import { iconPaths, iconSvg } from '../data/icons';

// Cursor glow: follow the pointer (hidden on touch devices in CSS).
window.addEventListener(
  'pointermove',
  (event) => {
    document.documentElement.style.setProperty('--mouse-x', `${event.clientX}px`);
    document.documentElement.style.setProperty('--mouse-y', `${event.clientY}px`);
  },
  { passive: true },
);

// Fade sections in as they scroll into view.
const revealObserver = new IntersectionObserver(
  (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')),
  { threshold: 0.12 },
);
document
  .querySelectorAll('.section, .bento-tile, .take-card, .fair-card')
  .forEach((element) => revealObserver.observe(element));

// Mobile menu.
const menuButton = document.querySelector<HTMLButtonElement>('[data-menu-button]');
const navLinks = document.querySelector<HTMLElement>('[data-nav-links]');

const setMenuOpen = (open: boolean) => {
  navLinks?.classList.toggle('open', open);
  menuButton?.setAttribute('aria-expanded', String(open));
  const icon = menuButton?.querySelector('svg');
  if (icon) icon.innerHTML = open ? iconPaths.close : iconPaths.menu;
};

menuButton?.addEventListener('click', () => setMenuOpen(!navLinks?.classList.contains('open')));
navLinks
  ?.querySelectorAll('a:not(.mobile-cta)')
  .forEach((link) => link.addEventListener('click', () => setMenuOpen(false)));

// FAQ accordion: one item open at a time.
document.querySelectorAll('[data-faq] .faq-item').forEach((item, _index, items) => {
  item.querySelector('button')?.addEventListener('click', () => {
    const willOpen = !item.classList.contains('open');
    items.forEach((other) => {
      other.classList.remove('open');
      other.querySelector('button')?.setAttribute('aria-expanded', 'false');
    });
    if (willOpen) {
      item.classList.add('open');
      item.querySelector('button')?.setAttribute('aria-expanded', 'true');
    }
  });
});

// Demo voting on the sample question cards (purely visual, nothing is sent).
const sparkle = iconSvg('sparkle', 12);

document.querySelectorAll<HTMLElement>('[data-question-card]').forEach((card) => {
  const yesButton = card.querySelector<HTMLButtonElement>('[data-vote="yes"]')!;
  const noButton = card.querySelector<HTMLButtonElement>('[data-vote="no"]')!;
  const track = card.querySelector<HTMLElement>('.vote-track span')!;

  const vote = (choice: 'yes' | 'no') => {
    // Nudge the crowd split slightly towards the user's pick.
    const yesShare = choice === 'yes' ? 64 : 61;
    card.classList.add('has-voted');
    yesButton.classList.toggle('selected', choice === 'yes');
    noButton.classList.toggle('selected', choice === 'no');
    yesButton.querySelector('strong')!.textContent = `${yesShare}%`;
    noButton.querySelector('strong')!.textContent = `${100 - yesShare}%`;
    track.style.width = `${yesShare}%`;

    if (!card.querySelector('.vote-confirmation')) {
      const confirmation = document.createElement('div');
      confirmation.className = 'vote-confirmation';
      confirmation.innerHTML = `${sparkle} NICE ONE. GET EARLY ACCESS TO MAKE IT COUNT.`;
      card.append(confirmation);
    }
  };

  yesButton.addEventListener('click', () => vote('yes'));
  noButton.addEventListener('click', () => vote('no'));
});

// Early-access form: sends the sign-up to site.waitlistEndpoint (the site's own
// server code, which saves it in the Cloudflare D1 database) and shows a
// thank-you in place of the form.
// Without JavaScript the form still posts as a normal page submit.
const waitlistForm = document.querySelector<HTMLFormElement>('[data-waitlist-form]');

const showThanks = (form: HTMLFormElement) => {
  const thanks = document.createElement('div');
  thanks.className = 'early-thanks';
  thanks.setAttribute('role', 'status');
  thanks.setAttribute('tabindex', '-1');
  const title = document.createElement('b');
  title.textContent = 'You’re on the list.';
  const line = document.createElement('p');
  line.textContent = 'We’ll email you the day Bharat Foreseez launches. Bolo, kya hoga?';
  thanks.append(title, line);
  form.replaceWith(thanks);
  thanks.focus();
};

if (waitlistForm) {
  const status = waitlistForm.querySelector<HTMLElement>('[data-waitlist-status]')!;
  const showError = (message = 'That didn’t go through. Please try again, or email info@sentivara.ai.') => {
    status.classList.add('is-error');
    status.textContent = message;
  };

  // Back from a no-JavaScript submit.
  const joined = new URLSearchParams(location.search).get('joined');
  if (joined === '1') showThanks(waitlistForm);
  else if (joined === 'error') showError();

  const submit = waitlistForm.querySelector<HTMLButtonElement>('[data-waitlist-submit]')!;
  const endpoint = waitlistForm.dataset.endpoint!;

  waitlistForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!waitlistForm.reportValidity()) return;

    const data = Object.fromEntries(new FormData(waitlistForm).entries());
    status.textContent = '';
    status.classList.remove('is-error');
    submit.disabled = true;
    submit.firstChild!.textContent = 'Sending… ';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await response.json().catch(() => ({}));
      if (response.status === 429) throw new Error('too_many');
      if (!response.ok || result.success !== true) throw new Error('send failed');
      showThanks(waitlistForm);
    } catch (error) {
      submit.disabled = false;
      submit.firstChild!.textContent = 'Get early access ';
      showError(
        error instanceof Error && error.message === 'too_many'
          ? 'Too many tries. Please wait a minute and try again.'
          : undefined,
      );
    }
  });
}
