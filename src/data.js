// ─────────────────────────────────────────────────────────────
//  All site content lives here. Edit text, dates, links, images.
//  Images are served from /public/images (see README).
// ─────────────────────────────────────────────────────────────

export const event = {
  name: 'No Mercy',
  subtitle: 'Open Air Festival',
  tagline: 'Three days. One stage. No mercy.',
  location: 'Napa, California, United States',
  dates: 'May 22 – May 24, 2026', // ← update for the next edition
  email: 'nomercyopenair@festival.com',
  phone: '+1 800 333 3333',
  phoneHref: '+18003333333',
};

// Nav + footer links. "merch" has no section yet, so it points to Contact.
export const navLinks = [
  { label: 'tickets', href: '#tickets' },
  { label: 'merch', href: '#contact' },
  { label: 'media', href: '#gallery' },
  { label: 'more', href: '#about' },
  { label: 'help', href: '#visitors' },
];

export const footerLinks = [
  [
    { label: 'Tickets', href: '#tickets' },
    { label: 'Lineup', href: '#stages' },
    { label: 'Media', href: '#gallery' },
  ],
  [
    { label: 'About', href: '#about' },
    { label: 'Merch', href: '#contact' },
    { label: 'Help', href: '#visitors' },
  ],
];

export const sectionIds = ['home', 'about', 'stages', 'map', 'gallery', 'visitors', 'tickets', 'contact'];

export const about = {
  lead: 'Feel the noise. Live the chaos.',
  text: 'This open-air heavy music festival is all about raw energy, massive riffs, and unstoppable crowds. From crushing headliners to rising underground bands, expect nonstop music, mosh pits, and a pure adrenaline-fueled atmosphere.',
  image: '/images/about.webp',
  stats: [
    { icon: 'users', value: '50K+', label: 'Festival Goers' },
    { icon: 'music', value: '30+', label: 'Artists' },
    { icon: 'zap', value: '3', label: 'Epic Days' },
    { icon: 'stage', value: '4', label: 'Massive stages' },
  ],
};

export const stages = [
  {
    day: 'Day 1', name: 'Main stage', time: '14:00 - 01:00', image: '/images/stage-main.webp',
    lineup: 'Bring Me The Horizon, KORN, Yellowcard and more…',
    fallback: 'linear-gradient(180deg,#ff2a2a,#8a1218 60%,#1a0508)',
  },
  {
    day: 'Day 2', name: 'Valley stage', time: '14:00 - 01:00', image: '/images/stage-valley.webp',
    lineup: 'Emarosa, Sleep Token, A Day to Remember, Slipknot and more…',
    fallback: 'linear-gradient(180deg,#9b4dff,#3b1b7e 60%,#0e0a1c)',
  },
  {
    day: 'Day 3', name: 'Chaos stage', time: '14:00 - 01:00', image: '/images/stage-chaos.webp',
    lineup: 'A Dead Poet Society, Animal As Leader, Karnivool and more…',
    fallback: 'linear-gradient(180deg,#ff9a3c,#a8361a 60%,#1a0a06)',
  },
];

export const mapData = {
  image: '/images/map.webp',
  legend: [
    { icon: 'stage', label: 'Stage A' },
    { icon: 'stage', label: 'Stage B' },
    { icon: 'tent', label: 'Camping' },
    { icon: 'utensils', label: 'Food zone' },
    { icon: 'toilet', label: 'Toilets' },
    { icon: 'person', label: 'Entrance / Exit' },
  ],
  // x / y are percentages of the map image – drag them to match your map.
  pins: [
    { icon: 'stage', label: 'Stage A', x: 22, y: 24 },
    { icon: 'stage', label: 'Stage B', x: 40, y: 52 },
    { icon: 'tent', label: 'Camping', x: 72, y: 16 },
    { icon: 'utensils', label: 'Food zone', x: 86, y: 46 },
    { icon: 'person', label: 'Entrance / Exit', x: 54, y: 78 },
  ],
};

export const gallery = [
  { src: '/images/gallery-1.webp', alt: 'Crowd and red stage lights', fallback: 'linear-gradient(180deg,#ff2a2a,#8a1218 60%,#1a0508)' },
  { src: '/images/gallery-2.webp', alt: 'Purple stage lighting', fallback: 'linear-gradient(180deg,#9b4dff,#3b1b7e 60%,#0e0a1c)' },
  { src: '/images/gallery-3.webp', alt: 'Stage flames at sunset', fallback: 'linear-gradient(180deg,#ff9a3c,#a8361a 60%,#1a0a06)' },
  { src: '/images/gallery-4.webp', alt: 'Blue laser stage show', fallback: 'linear-gradient(180deg,#1ec8ff,#0b5c86 60%,#04141c)' },
  { src: '/images/gallery-5.webp', alt: 'Green lit festival stage', fallback: 'linear-gradient(180deg,#8ce04a,#1e6b3a 60%,#08150c)' },
  { src: '/images/gallery-6.webp', alt: 'Magenta stage at night', fallback: 'linear-gradient(180deg,#ff3fd0,#8a1b7a 60%,#1a0818)' },
];

export const visitorInfo = [
  { icon: 'pin', title: 'How to get there', text: 'Napa is easily accessible by car. Free parking and shuttle services available.' },
  { icon: 'bag', title: 'Bring with you', text: 'ID, comfortable clothes, sunscreen, power bank and good vibes.' },
  { icon: 'bulb', title: 'Tips', text: 'Arrive early, stay hydrated, and take breaks. Let’s keep it safe and fun!' },
];

export const ticketTypes = [
  '3-Day General Admission',
  '3-Day VIP',
  'Day 1 – Main stage',
  'Day 2 – Valley stage',
  'Day 3 – Chaos stage',
  'Camping add-on',
];

export const socials = [
  { icon: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/' },
  { icon: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/' },
  { icon: 'twitter', label: 'Twitter', href: 'https://twitter.com/' },
  { icon: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/' },
];
