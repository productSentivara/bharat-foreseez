/**
 * Page copy and demo data. Edit text here; the components only handle layout.
 */

export const site = {
  name: 'Bharat Foreseez',
  tagline: 'People’s opinions. A brighter tomorrow.',
  title: 'Bharat Foreseez | People’s opinions. A brighter tomorrow.',
  description:
    "Bharat Foreseez is launching soon: a free social opinion app for India. Forecast what happens next, debate with people who care, and earn points and rank. Points only, no real money.",
  ogTitle: 'Bharat Foreseez | People’s opinions. A brighter tomorrow.',
  ogDescription: 'Coming soon. Forecast what happens next, say why, climb the ranks. Free, points only, 18+.',
  contactEmail: 'info@sentivara.ai',
  /** The app is not live yet. Every "Get early access" button scrolls to the sign-up form. */
  waitlistUrl: '#early-access',
  /**
   * Where the early-access form sends sign-ups. FormSubmit (formsubmit.co) emails
   * each one to the address at the end. The very first sign-up sends an
   * activation email to that inbox: click "Activate Form" once, and every
   * sign-up after that arrives as an email.
   */
  waitlistEndpoint: 'https://formsubmit.co/ajax/info@sentivara.ai',
  /** The same form without JavaScript (a normal page submit). */
  waitlistFallback: 'https://formsubmit.co/info@sentivara.ai',
  waitlistLabel: 'Get early access',
  /** Status shown in badges around the page. Change to '' at launch. */
  launchStatus: 'Coming soon',
  // Fill in when the app is in the stores.
  playStoreUrl: '#',
  appStoreUrl: '#',
};

export const navLinks = [
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Topics', href: '#topics' },
  { label: 'Leaderboard', href: '#leaderboard' },
  { label: 'Fair play', href: '#fair-play' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

/** Scrolling strip under the nav. */
export const cultureTicker = [
  'COMING SOON',
  'FORECAST WHAT’S NEXT',
  'SAY WHY',
  'CLIMB THE RANKS',
  'SABKI RAAY, EK JAGAH',
];

/** Dark strip at the bottom of the hero. */
export const heroTicker = ['Free forever', 'No money involved', 'Points, not cash', 'Official sources'];

export const heroMicrocopy = ['Free to join', '18+ only', 'Points only'];

/** The sample question shown on the hero and feed phones. */
export const featuredQuestion = {
  topic: 'CRICKET',
  closes: 'Closes in 2d',
  title: 'Will India win the series 3–1?',
  context: 'India vs Australia · 4th Test',
  yes: 62,
  debating: '12.4k',
  calls: '24.8k',
};

export const secondaryQuestion = { topic: 'TECH', title: 'Will AI phones lead sales this year?' };

export const steps = [
  { title: 'Pick your world', text: 'From cricket to culture, follow the topics you actually care about.' },
  { title: 'Forecast', text: 'Tap Yes or No on a question. Simple, quick, and completely free.' },
  { title: 'Say why', text: 'Share your opinion, find your people, and join a lively debate.' },
  { title: 'Climb the ranks', text: 'Official results decide each forecast. Build points, accuracy, and your rank.' },
];

export const feedFeatures = [
  'Live Yes/No crowd split',
  'Clear close time and result rules',
  'A feed tuned to your interests',
];

export const debateComments = [
  {
    initials: 'RK',
    name: 'Rohan K.',
    side: 'YES',
    text: 'The home record says it all. This team knows how to close.',
    likes: 12,
  },
  {
    initials: 'MS',
    name: 'Meera S.',
    side: 'NO',
    text: 'The final match-up is much closer than the crowd thinks.',
    likes: 21,
  },
  {
    initials: 'VA',
    name: 'Vik A.',
    side: 'YES',
    text: 'Form and confidence are both peaking at the right time.',
    likes: 30,
  },
];

export const leaderboard = {
  podium: [
    { initials: 'RN', rank: 2, name: 'Rina' },
    { initials: 'AK', rank: 1, name: 'Arjun' },
    { initials: 'ZM', rank: 3, name: 'Zoya' },
  ],
  // Rows are rendered with `white-space: pre`, so the spacing is intentional.
  rows: [
    { text: '4  Dev S.     6,820 pts' },
    { text: '5  Maya K.    6,540 pts' },
    { text: '6  Kabir R.   6,210 pts' },
    { text: '24  You        4,890 pts', you: true },
  ],
};

export const pointsHistory = {
  total: '8,460',
  standing: 'Top 4% this week',
  accuracy: '72%',
  streak: '8',
  activity: [
    { title: 'Series forecast', meta: 'Today · Right', points: '+120', won: true },
    { title: 'Market forecast', meta: 'Today · Right', points: '+80', won: true },
    { title: 'Tech forecast', meta: 'Today · Missed', points: '−20', won: false },
  ],
};

export const rankStats = [
  { value: '72%', label: 'Accuracy' },
  { value: '#24', label: 'This week' },
  { value: '8', label: 'Day streak' },
];

export const topics = [
  { name: 'Cricket', icon: 'C', live: 28, color: 'mint' },
  { name: 'Politics', icon: '◉', live: 16, color: 'lavender' },
  { name: 'Markets', icon: '↗', live: 12, color: 'yellow' },
  { name: 'Bollywood & OTT', icon: '▷', live: 21, color: 'coral' },
  { name: 'Tech', icon: '⌘', live: 18, color: 'blue' },
  { name: 'Startups', icon: '◒', live: 9, color: 'pink' },
  { name: 'Sports', icon: '●', live: 24, color: 'green' },
  { name: 'Pop Culture', icon: '✦', live: 14, color: 'purple' },
];

export const fairPlay = [
  { title: 'Rules before you forecast', text: 'Every question states exactly how and when it will be resolved.' },
  { title: 'Evidence you can open', text: 'Every result includes a direct link to the official source.' },
  { title: 'Cancelled means points returned', text: 'If an event is cancelled, the question closes and everyone gets their points back.' },
  {
    title: 'Forecast · Debate · Rank',
    text: 'Foreseez is India’s first social app where your opinions keep score. Free to play, no money, just bragging rights.',
  },
];

// Facts about the app, shown large in the community section.
export const stats = [
  { value: '₹0', label: 'To join and play' },
  { value: '8', label: 'Topics to follow' },
  { value: '18+', label: 'Only, always' },
];

export const socialMarquee = 'BIG OPINIONS · SMART FORECASTS · ZERO BORING · ';

// Example takes, the kind of opinions people post in debates. They are
// illustrative content, not user reviews, so they carry no personal names.
export const takesHeading = { title: 'Opinions worth', highlight: 'arguing about.' };
export const takesNote = 'Examples for illustration. Not real user posts.';

export const takes = [
  {
    text: '“Home conditions, in-form openers and a bowling attack that’s finally settled. 3–1 India, and I’m not even nervous.”',
    topic: 'Cricket',
    icon: 'C',
    side: 'YES',
  },
  {
    text: '“Everyone’s forecasting a rally after the policy meeting. I think the market priced it in weeks ago. Sticking with No.”',
    topic: 'Markets',
    icon: '↗',
    side: 'NO',
  },
  {
    text: '“A big-star sequel on a festive weekend? That opening-day number is going to break records.”',
    topic: 'Bollywood & OTT',
    icon: '▷',
    side: 'YES',
  },
];

export const faqs = [
  {
    question: 'When does the app launch?',
    answer:
      'Soon. We’re putting the finishing touches on the app. Tap “Get early access” and we’ll let you know the day it goes live.',
  },
  {
    question: 'Is Foreseez free?',
    answer:
      'Yes. Foreseez is completely free to join and play. There are no deposits, entry fees, or paid features.',
  },
  {
    question: 'Is this betting?',
    answer:
      'No. Foreseez is a social opinion game. You play for points only, and no real money is involved.',
  },
  {
    question: 'Do points have cash value?',
    answer:
      'No. Points are only used to track your accuracy, streaks, and leaderboard rank. They cannot be bought, sold, transferred, or withdrawn.',
  },
  {
    question: 'How are results decided?',
    answer:
      'Every question includes a clear rule and a named official source. Once the outcome is confirmed, we post the result and link the evidence.',
  },
  {
    question: 'Who can play?',
    answer:
      'Foreseez is designed for people aged 18 and over in India who enjoy sharing opinions and testing their forecasting instincts.',
  },
  {
    question: 'How do I climb the leaderboard?',
    answer: 'Make accurate forecasts, build streaks, and earn points when results come in. Consistency beats guesswork.',
  },
];

export const footerLinks = [
  { label: 'About', href: '#' },
  { label: 'Fair play', href: '#fair-play' },
  { label: 'Privacy', href: '#' },
  { label: 'Terms', href: '#' },
  { label: 'Contact', href: '#contact' },
];

// Replace '#' with the real profile URLs.
export const socialLinks = [
  { label: 'Instagram', short: 'ig', href: '#' },
  { label: 'X', short: 'x', href: '#' },
  { label: 'LinkedIn', short: 'in', href: '#' },
];
