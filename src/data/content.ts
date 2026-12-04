/**
 * Page copy and demo data. Edit text here; the components only handle layout.
 */

export const site = {
  name: 'Bharat Foreseez',
  tagline: 'People’s opinions. A brighter tomorrow.',
  title: 'Bharat Foreseez | People’s opinions. A brighter tomorrow.',
  description:
    "Bharat Foreseez is a free social opinion app for India. Make Yes/No calls on what's happening, debate with people who care, and earn points and rank. Points only, no real money.",
  ogTitle: 'Bharat Foreseez | People’s opinions. A brighter tomorrow.',
  ogDescription: 'Your take matters here. Make the call, back your take, climb the ranks. Free, points only, 18+.',
  contactEmail: 'hello@foreseez.app',
  // Replace with the real store listings before launch.
  playStoreUrl: '#',
  appStoreUrl: '#',
};

export const navLinks = [
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Topics', href: '#topics' },
  { label: 'Leaderboard', href: '#leaderboard' },
  { label: 'Fair play', href: '#fair-play' },
  { label: 'FAQ', href: '#faq' },
];

/** Scrolling strip under the nav. */
export const cultureTicker = [
  'CALL IT',
  'BACK YOUR TAKE',
  'CLIMB THE RANKS',
  'NO CASH. JUST CLOUT.',
  'SABKI RAAY, EK JAGAH',
];

/** Dark strip at the bottom of the hero. */
export const heroTicker = ['Free forever', 'No money involved', 'Points, not payouts', 'Official sources'];

export const heroMicrocopy = ['Free to join', '18+ community', 'Points only'];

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
  { title: 'Make your call', text: 'Tap Yes or No on a live question. Simple, quick, and completely free.' },
  { title: 'Back your take', text: 'Share why you think so, find your people, and join a lively debate.' },
  { title: 'Climb the ranks', text: 'Official results settle the call. Build points, accuracy, and your rank.' },
];

export const feedFeatures = [
  'Live Yes/No crowd split',
  'Clear close time and resolution rules',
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
    { title: 'Series call settled', meta: 'Today · Won', points: '+120', won: true },
    { title: 'Market call settled', meta: 'Today · Won', points: '+80', won: true },
    { title: 'Tech call settled', meta: 'Today · Missed', points: '−20', won: false },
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
  { title: 'Rules before the call', text: 'Every question states exactly how and when it will be resolved.' },
  { title: 'Evidence you can open', text: 'Settled results include a direct link to the official source.' },
  { title: 'Cancelled means void', text: 'If an event is cancelled, the question is voided and all points are refunded.' },
  { title: 'Skill, opinion, community', text: 'Foreseez is a free game of skill and opinion—not a money game.' },
];

// Placeholder numbers: the page marks them as illustrative.
export const stats = [
  { value: '12.4k', label: 'debating now*' },
  { value: '2.1M', label: 'points earned today*' },
  { value: '840', label: 'questions settled*' },
];

export const socialMarquee = 'BIG TAKES · SMART CALLS · ZERO BORING · ';

// Example takes, the kind of opinions people post in debates. They are
// illustrative content, not user reviews, so they carry no personal names.
export const takesHeading = 'The kind of takes you’ll find here.';

export const takes = [
  {
    text: '“Home conditions, in-form openers and a bowling attack that’s finally settled. 3–1 India, and I’m not even nervous.”',
    topic: 'Cricket',
    icon: 'C',
    side: 'YES',
  },
  {
    text: '“Everyone’s calling a rally after the policy meeting. I think the market priced it in weeks ago. Sticking with No.”',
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
    question: 'Is Foreseez free?',
    answer:
      'Yes. Foreseez is completely free to join and play. There are no deposits, entry fees, or paid features required to make calls.',
  },
  {
    question: 'Is this betting?',
    answer:
      'No. Foreseez is a social opinion game. You make Yes or No calls for points only—there is no wagering and no real money involved.',
  },
  {
    question: 'Do points have cash value?',
    answer:
      'No. Points are only used to track your accuracy, streaks, and leaderboard rank. They cannot be bought, sold, transferred, or withdrawn.',
  },
  {
    question: 'How are questions settled?',
    answer:
      'Every question includes a clear rule and named official source. Once the outcome is confirmed, we settle the question and link the evidence.',
  },
  {
    question: 'Who can play?',
    answer:
      'Foreseez is designed for people aged 18 and over in India who enjoy sharing opinions and testing their forecasting instincts.',
  },
  {
    question: 'How do I climb the leaderboard?',
    answer: 'Make accurate calls, build streaks, and earn points when questions settle. Consistency beats guesswork.',
  },
];

export const footerLinks = [
  { label: 'About', href: '#' },
  { label: 'Fair play', href: '#fair-play' },
  { label: 'Privacy', href: '#' },
  { label: 'Terms', href: '#' },
  { label: 'Contact', href: '#' },
];

// Replace '#' with the real profile URLs.
export const socialLinks = [
  { label: 'Instagram', short: 'ig', href: '#' },
  { label: 'X', short: 'x', href: '#' },
  { label: 'LinkedIn', short: 'in', href: '#' },
];
