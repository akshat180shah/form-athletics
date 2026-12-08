// Navigation links, custom teamwear options, and footer metadata.

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Custom Teamwear', to: '/#custom-teamwear' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const CUSTOM_CAPABILITIES = [
  {
    id: 'colours',
    label: '01 / Palette',
    title: 'Colours',
    detail:
      'Pantone-matched home, away, and alternate colourways with zero dye bleed across full seasons.',
  },
  {
    id: 'numbers',
    label: '02 / Roster',
    title: 'Names & Numbers',
    detail:
      'Custom athletic typography, squad back numbers, and matching shorts numbering per player.',
  },
  {
    id: 'crests',
    label: '03 / Emblem',
    title: 'Team Logos',
    detail:
      'High-definition woven crests, matte silicone badges, or breathable sublimated emblems.',
  },
  {
    id: 'sponsors',
    label: '04 / Zoning',
    title: 'Sponsor Placements',
    detail:
      'Balanced front-chest, sleeve, and back-hem layouts proportioned across every garment size.',
  },
  {
    id: 'designs',
    label: '05 / Silhouette',
    title: 'Jersey Designs',
    detail:
      'Custom collar profiles, raglan or set-in sleeves, geometric side panels, and knit trims.',
  },
];

export const CUSTOM_KIT_TIERS = [
  {
    id: 'matchday',
    tabLabel: 'Matchday Kits',
    sportTag: 'Football • Basketball • Cricket',
    headline: 'Built for 90-minute & four-quarter intensity.',
    image: '/images/prod-away-kit.jpg',
    imageAlt: 'Two football players in custom navy matchday jerseys conversing on the pitch',
    imagePosition: 'center 18%',
    specs: [
      { key: 'Fabric Base', value: '145–165 GSM Micro-Mesh' },
      { key: 'Print Method', value: 'Full-Garment Sublimation' },
      { key: 'Collar Options', value: 'Crew, V-Neck, or Ribbed Polo' },
      { key: 'Size Grading', value: 'Youth S to Adult 3XL' },
    ],
  },
  {
    id: 'training',
    tabLabel: 'Training & Trackwear',
    sportTag: 'Quarter-Zips • Track Pants • Warm-Ups',
    headline: 'Cohesive travel and session layers for the whole squad.',
    image: '/images/prod-track-pants.jpg',
    imageAlt: 'Athletes running outdoors in coordinated black and stone training layers',
    imagePosition: 'center 42%',
    specs: [
      { key: 'Fabric Base', value: '205–220 GSM 4-Way Stretch' },
      { key: 'Branding Finish', value: 'Heat-Transfer Crest & Initials' },
      { key: 'Hardware', value: 'Locking YKK Ankle & Pocket Zips' },
      { key: 'Fit Profile', value: 'Articulated Athletic Taper' },
    ],
  },
  {
    id: 'sideline',
    tabLabel: 'Sideline & Kit Bags',
    sportTag: 'Caps • Duffel Bags • Match Socks',
    headline: 'From tunnel arrival to away-day travel.',
    image: '/images/locker-prep.jpg',
    imageAlt: 'Athlete packing custom team jersey and travel bag in locker room',
    imagePosition: 'center 35%',
    specs: [
      { key: 'Bag Capacity', value: '45L Ripstop with Boot Tunnel' },
      { key: 'Headwear', value: 'Structured 6-Panel Twill' },
      { key: 'Crest Method', value: '3D Embroidery or Woven Patch' },
      { key: 'Squad ID', value: 'Numbered Player Tagging' },
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Share your vision',
    description:
      'Send your sport, squad size, colours, and crest ideas through our custom order brief.',
  },
  {
    step: '02',
    title: 'Approve your design',
    description:
      'Review flat technical mockups, sponsor sizing, and player roster proofs before production.',
  },
  {
    step: '03',
    title: 'Get your team ready',
    description:
      'Receive individually bagged, match-ready kits graded across your full squad size run.',
  },
];

export const BRAND_PILLARS = [
  {
    tag: 'TEXTILES',
    title: 'Quality-first materials',
    description:
      'We build with high-breathability polyester meshes, 4-way stretch interlocks, and colourfast inks tested to survive weekly match washes.',
  },
  {
    tag: 'IDENTITY',
    title: 'Custom team identity',
    description:
      'Every club deserves a distinct silhouette—not a generic template with a pasted badge. Layouts are balanced to your crest and colours.',
  },
  {
    tag: 'CONSTRUCTION',
    title: 'Performance-focused construction',
    description:
      'Articulated sleeves, flatlock anti-chafe seams, and sweat-mapped ventilation zones keep players focused from whistle to full time.',
  },
  {
    tag: 'FINISHING',
    title: 'Attention to detail',
    description:
      'Consistent typography alignment, collar recovery, and size-by-size roster verification ensure every player looks sharp on arrival.',
  },
];

export const SPORT_OPTIONS = [
  'Football',
  'Basketball',
  'Cricket',
  'Training & Multi-Sport',
];

export const PRODUCT_REQUIREMENT_OPTIONS = [
  'Matchday Jerseys',
  'Full Kit (Jersey + Shorts)',
  'Training Tops',
  'Track Pants',
  'Caps & Accessories',
  'Team Kit Bags',
];

export const CUSTOMISATION_OPTIONS = [
  'Custom Club Colours',
  'Player Names & Numbers',
  'Club Crest / Logo Application',
  'Sponsor Logo Placement',
  'Bespoke Pattern / Collar Design',
];

// Clearly labelled placeholder contact details (no fabricated live studio claims).
export const PLACEHOLDER_CONTACT = {
  email: 'orders@form-athletics.example',
  phone: '+91 00000 00000 (Placeholder)',
  address: 'Studio Placeholder — Sector 44, Athletic Apparel District, IN',
  hours: 'Mon – Sat, 10:00 – 18:30 IST',
};
