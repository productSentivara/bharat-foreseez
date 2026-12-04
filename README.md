# Bharat Foreseez — landing page

Source code for the Bharat Foreseez marketing site: a single static page built with
[Astro](https://astro.build) and Tailwind CSS v4 (used for the CSS reset and the `container` class only;
all styling is plain CSS).

## Getting started

You need Node.js 22.23 or newer (required by Astro 7).

```bash
npm install
npm run dev       # local dev server at http://localhost:4321
npm run build     # production build into dist/
npm run preview   # serve the built dist/ folder locally
npm run check     # type-check the project
```

`npm run build` produces the same kind of folder you upload to your host: `index.html`,
`favicon.png` and an `_astro/` folder with the CSS, fonts and optimised images.
Upload the **contents** of `dist/` to the web root.

## Project layout

```
public/
  favicon.png                 copied to the site root as-is
src/
  assets/
    bharat-mark.svg           logo mark
    foreseez-friends.webp     hero photo (resized to 480/720/960/1024 px at build time)
  data/
    content.ts                ALL page copy and demo data — edit text here
    icons.ts                  line icons (SVG paths) shared by components and the script
  layouts/
    BaseLayout.astro          <head>, meta tags, fonts, global CSS, page script
  pages/
    index.astro               the page: assembles the sections in order
  components/
    Nav.astro                 sticky header + mobile menu
    CultureTicker.astro       saffron scrolling strip under the header
    Hero.astro
    HowItWorks.astro          #how-it-works
    ProductShowcase.astro     feed / debate / points rows
    Topics.astro              #topics
    FairPlay.astro            #fair-play
    Community.astro           #leaderboard: marquee, stats, quotes
    Faq.astro                 #faq
    Download.astro            #download
    Footer.astro
    Logo.astro, Eyebrow.astro, Icon.astro, QuestionCard.astro
    phones/                   phone mockups (frame + four app screens)
  scripts/
    interactions.ts           cursor glow, scroll reveal, mobile menu, FAQ accordion, demo voting
  styles/
    global.css                entry point: imports Tailwind, then the files below in cascade order
    tokens.css                brand colours and CSS variables
    base.css                  defaults, layout, buttons, headings, avatars
    nav.css, hero.css, phone.css, how-it-works.css, showcase.css, topics.css,
    fair-play.css, community.css, faq.css, download.css, footer.css
    motion.css                scroll-reveal + prefers-reduced-motion (loaded last)
```

## Common edits

- **Text, FAQs, topics, quotes, stats:** `src/data/content.ts`.
- **Store links, contact email, social links:** `site`, `socialLinks` in `src/data/content.ts`
  (they are `#` placeholders right now).
- **Colours:** `src/styles/tokens.css`.
- **Hero photo:** replace `src/assets/foreseez-friends.webp` (keep a 4:5 portrait crop, ideally ≥1024 px wide
  and from the original high-quality file).
- **Before launch:** the stats band numbers are marked as illustrative, the quotes are labelled as samples,
  and the QR code is a placeholder pattern — swap these for real content.
- **Domain:** set `site` in `astro.config.mjs` once the live URL is known.

Breakpoints used in the CSS: 1000px (tablet), 760px (mobile) and 390px (small phones).
