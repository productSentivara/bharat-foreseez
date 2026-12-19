/**
 * The website's small server code (a Cloudflare Worker).
 *
 * Every page and image is served straight from the built site (the dist folder).
 * Only /api/... addresses reach this code. Today there is one:
 *
 *   POST /api/early-access
 *   Saves an early-access sign-up as one row in the D1 database
 *   "foreseez-website", table early_access (see migrations/).
 */

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  DB: {
    prepare(query: string): { bind(...values: unknown[]): { run(): Promise<unknown> } };
  };
  SIGNUP_LIMITER: { limit(options: { key: string }): Promise<{ success: boolean }> };
}

const LIVE_HOSTS = ['bharatforeseez.com', 'www.bharatforeseez.com'];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[0-9+\-\s()]{6,20}$/;
const MAX_BODY_BYTES = 10_000;

type Fields = Record<string, string>;

/** Reads the form, sent either as JSON (normal) or as a plain form post (no JavaScript). */
async function readFields(request: Request): Promise<Fields | null> {
  const length = Number(request.headers.get('content-length') ?? 0);
  if (length > MAX_BODY_BYTES) return null;
  const type = request.headers.get('content-type') ?? '';
  try {
    if (type.includes('application/json')) {
      const data = await request.json();
      if (!data || typeof data !== 'object') return null;
      return Object.fromEntries(Object.entries(data).map(([k, v]) => [k, typeof v === 'string' ? v : '']));
    }
    const form = await request.formData();
    const fields: Fields = {};
    form.forEach((value, key) => {
      fields[key] = typeof value === 'string' ? value : '';
    });
    return fields;
  } catch {
    return null;
  }
}

const clean = (value: string | undefined, max: number) => (value ?? '').trim().replace(/\s+/g, ' ').slice(0, max + 1);

/** Checks the sign-up. Returns the cleaned values, or the reason it was refused. */
function check(fields: Fields) {
  const name = clean(fields.name, 80);
  const email = clean(fields.email, 120).toLowerCase();
  const phone = clean(fields.phone, 20);
  const city = clean(fields.city, 60);

  if (!name || name.length > 80) return { error: 'name' } as const;
  if (!EMAIL_PATTERN.test(email) || email.length > 120) return { error: 'email' } as const;
  if (phone && !PHONE_PATTERN.test(phone)) return { error: 'phone' } as const;
  if (city.length > 60) return { error: 'city' } as const;
  if (fields.age_18_plus !== 'Yes') return { error: 'age' } as const;

  return { name, email, phone: phone || null, city: city || null } as const;
}

async function earlyAccess(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  const wantsJson = (request.headers.get('accept') ?? '').includes('application/json');

  // Answer as JSON for the page's script, or send a no-JavaScript visitor back to the form.
  const reply = (ok: boolean, status: number, reason?: string) =>
    wantsJson
      ? Response.json(ok ? { success: true } : { success: false, reason }, { status })
      : Response.redirect(`${url.origin}/?joined=${ok ? '1' : 'error'}#early-access`, 303);

  if (!env.DB || !env.SIGNUP_LIMITER) {
    console.error('early_access: DB or SIGNUP_LIMITER binding is missing');
    return reply(false, 500, 'not_configured');
  }

  // A limit of a few sign-ups a minute from one connection. The address is used for
  // counting only and is never saved.
  const ip = request.headers.get('cf-connecting-ip') ?? 'unknown';
  const { success: allowed } = await env.SIGNUP_LIMITER.limit({ key: ip });
  if (!allowed) return reply(false, 429, 'too_many');

  const fields = await readFields(request);
  if (!fields) return reply(false, 400, 'bad_request');

  // Spam trap: people never see this field, bots fill it. Pretend it worked, save nothing.
  if ((fields._honey ?? '').trim()) return reply(true, 200);

  const result = check(fields);
  if ('error' in result) return reply(false, 400, result.error);

  const source = LIVE_HOSTS.includes(url.hostname) ? 'live' : 'preview';

  try {
    // One row per email. Signing up again updates name, phone and city
    // (keeping old phone and city if left blank) and keeps the first sign-up date.
    await env.DB.prepare(
      `INSERT INTO early_access (name, email, phone, city, source)
       VALUES (?1, ?2, ?3, ?4, ?5)
       ON CONFLICT (email) DO UPDATE SET
         name = excluded.name,
         phone = COALESCE(excluded.phone, early_access.phone),
         city = COALESCE(excluded.city, early_access.city),
         updated_at = strftime('%Y-%m-%d %H:%M:%S', 'now', '+5 hours', '+30 minutes')`,
    )
      .bind(result.name, result.email, result.phone, result.city, source)
      .run();
  } catch (error) {
    console.error('early_access insert failed', error);
    return reply(false, 500, 'save_failed');
  }

  return reply(true, 200);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/early-access') {
      if (request.method !== 'POST') {
        return new Response('Method not allowed', { status: 405, headers: { Allow: 'POST' } });
      }
      return earlyAccess(request, env);
    }

    if (url.pathname.startsWith('/api/')) return new Response('Not found', { status: 404 });

    return env.ASSETS.fetch(request);
  },
};
