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
      confirmation.innerHTML = `${sparkle} NICE CALL. GET EARLY ACCESS TO MAKE IT COUNT.`;
      card.append(confirmation);
    }
  };

  yesButton.addEventListener('click', () => vote('yes'));
  noButton.addEventListener('click', () => vote('no'));
});
