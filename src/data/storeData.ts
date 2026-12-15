export type CategoryId =
  | 'Cricket'
  | 'Badminton'
  | 'Football'
  | 'Volleyball'
  | 'Accessories';

export interface HeroBatModel {
  id: string;
  titleLead: string;
  titleAccent: string;
  subtitle: string;
  pricePkr: number;
  exploreLabel: string;
  imageUrl: string;
  specs: {
    grade: string;
    weight: string;
    handle: string;
    edge: string;
    sweetSpot: string;
    finish: string;
  };
}

export interface GripSwatch {
  id: string;
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  code: string;
  name: string;
  category: CategoryId;
  specLine: string;
  pricePkr: number;
  imageUrl: string;
  variantLabel: string;
  variants: string[];
  description: string;
  specs: { label: string; value: string }[];
}

export interface DisciplineItem {
  id: CategoryId;
  index: string;
  name: string;
  grade: string;
  tagline: string;
  featuredTitle: string;
  featuredSub: string;
}

export interface FieldStory {
  id: string;
  code: string;
  location: string;
  quote: string;
  imageUrl: string;
}

export interface TrustItem {
  num: string;
  title: string;
  subtitle: string;
  icon: 'delivery' | 'exchange' | 'payment' | 'inspection';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const STORE_CONFIG = {
  brandName: 'REHMANI SPORTS',
  shortBrand: 'REHMANI',
  whatsappNumber: '923000000000',
  phoneDisplay: '+92 300 0000000',
  email: 'support@rehmanisports.pk',
  storeAddress: 'Sports Market, Sialkot & Lahore, Pakistan',
  paymentMethods: [
    'Cash on Delivery (COD)',
    'Bank Transfer (IBFT)',
    'JazzCash / Easypaisa',
  ],
};

export const HERO_MODELS: HeroBatModel[] = [
  {
    id: 'pro-reserve-willow',
    titleLead: 'Pro Reserve',
    titleAccent: 'Willow',
    subtitle: 'Hand-pressed English willow dynamics.',
    pricePkr: 18500,
    exploreLabel: 'Explore bats by grade.',
    imageUrl: '/images/hero-bat.jpg',
    specs: {
      grade: 'Grade 1+',
      weight: '1,180g',
      handle: '9-Piece',
      edge: '40mm',
      sweetSpot: 'Mid-Low',
      finish: 'Hand-Oiled',
    },
  },
  {
    id: 'players-edition-willow',
    titleLead: 'Players Grade',
    titleAccent: 'Willow',
    subtitle: 'Unbleached 8-grain tournament clefts.',
    pricePkr: 24500,
    exploreLabel: 'Explore bats by grade.',
    imageUrl: '/images/hero-bat.jpg',
    specs: {
      grade: 'Grade A+',
      weight: '1,165g',
      handle: '12-Piece',
      edge: '41mm',
      sweetSpot: 'Mid-Blade',
      finish: 'Raw Linseed',
    },
  },
  {
    id: 'club-reserve-kashmir',
    titleLead: 'Club Reserve',
    titleAccent: 'Kashmir',
    subtitle: 'Seasoned clefts for high-volume nets.',
    pricePkr: 11500,
    exploreLabel: 'Explore bats by grade.',
    imageUrl: '/images/hero-bat.jpg',
    specs: {
      grade: 'Select KW',
      weight: '1,205g',
      handle: '9-Piece',
      edge: '39mm',
      sweetSpot: 'Low-Mid',
      finish: 'Pre-Pressed',
    },
  },
];

export const CROSS_SELL_BALL: Product = {
  id: 'match-leather-ball',
  code: '00 — CRICKET',
  name: 'Match grade leather ball',
  category: 'Cricket',
  specLine: '4-piece alum-tanned / 156g match weight',
  pricePkr: 2400,
  imageUrl: '/images/hero-ball.jpg',
  variantLabel: 'Select Color',
  variants: ['Red Match Leather', 'White Match Leather'],
  description:
    'Hand-stitched 4-piece alum-tanned leather cricket ball with a high-density cork core built for 40–50 over club matches.',
  specs: [
    { label: 'Construction', value: '4-Piece Hand-Stitched' },
    { label: 'Weight', value: '156g Official Match' },
    { label: 'Core', value: 'Cork & Wool Wound' },
  ],
};

export const GRIP_CUSTOMIZER = {
  addonPricePkr: 850,
  copy: 'Your bat, your grip — choose the grip colors that define your game and stand out at the crease.',
  swatches: [
    { id: 'crimson', name: 'Crimson', hex: '#C42038' },
    { id: 'burgundy', name: 'Burgundy', hex: '#6B1D34' },
    { id: 'ivory', name: 'Ivory', hex: '#EFECE4' },
    { id: 'navy', name: 'Navy', hex: '#1C2E4A' },
    { id: 'charcoal', name: 'Charcoal', hex: '#252D29' },
  ] as GripSwatch[],
};

export const DISCIPLINES: DisciplineItem[] = [
  {
    id: 'Cricket',
    index: '01 / 04',
    name: 'Cricket',
    grade: 'Match',
    tagline: 'Hand-selected willow bats & stitched leather balls.',
    featuredTitle: 'Pro Reserve',
    featuredSub: 'Cricket Willow',
  },
  {
    id: 'Badminton',
    index: '02 / 04',
    name: 'Badminton',
    grade: 'Pro Carbon',
    tagline: 'Isometric graphite frames & goose feather tubes.',
    featuredTitle: 'Aero-Max',
    featuredSub: 'Court Carbon',
  },
  {
    id: 'Football',
    index: '03 / 04',
    name: 'Football',
    grade: 'Size 5',
    tagline: 'Thermo-bonded & hand-stitched match spheres.',
    featuredTitle: 'Pro Match',
    featuredSub: 'Pitch Edition',
  },
  {
    id: 'Volleyball',
    index: '04 / 04',
    name: 'Volleyball',
    grade: 'Tour Spec',
    tagline: '18-panel micro-leather court volleyballs.',
    featuredTitle: 'Tour Match',
    featuredSub: 'Court Leather',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'pro-reserve-willow',
    code: '01 — CRICKET',
    name: 'Pro Reserve English Willow',
    category: 'Cricket',
    specLine: 'Grade 1+ / 1,180g / 9-piece cane handle',
    pricePkr: 18500,
    imageUrl: '/images/catalog-cricket.jpg',
    variantLabel: 'Select Weight / Handle',
    variants: ['SH / 1,180g', 'SH / 1,210g', 'LH / 1,185g'],
    description:
      'Hand-pressed Grade 1+ English willow bat with a 40mm edge profile, mid-low sweet spot, and 9-piece Sarawak cane handle.',
    specs: [
      { label: 'Willow', value: 'Grade 1+ English Willow' },
      { label: 'Weight', value: '1,180g' },
      { label: 'Edge Profile', value: '40mm Full Spine' },
      { label: 'Finish', value: 'Hand-Oiled' },
    ],
  },
  {
    id: 'aero-max-racket',
    code: '02 — BADMINTON',
    name: 'Aero-Max Carbon Racket',
    category: 'Badminton',
    specLine: 'High-modulus carbon / 82g / 28 lbs tension',
    pricePkr: 9200,
    imageUrl: '/images/catalog-badminton.jpg',
    variantLabel: 'Select String Tension',
    variants: ['Strung — 26 lbs', 'Strung — 28 lbs', 'Unstrung Frame'],
    description:
      'Lightweight 4U high-modulus carbon graphite racket engineered for rapid net exchanges and crisp smash repulsion.',
    specs: [
      { label: 'Material', value: 'High-Modulus Carbon' },
      { label: 'Weight', value: '82g (4U / G5)' },
      { label: 'Max Tension', value: '28–30 lbs' },
      { label: 'Cover', value: 'Full Thermal Bag' },
    ],
  },
  {
    id: 'pro-match-football',
    code: '03 — FOOTBALL',
    name: 'Pro Match Stitched Football',
    category: 'Football',
    specLine: 'Size 5 / Textured PU / Hand-stitched',
    pricePkr: 4800,
    imageUrl: '/images/catalog-football.jpg',
    variantLabel: 'Select Surface Edition',
    variants: ['Size 5 — Grass Match', 'Size 5 — Turf Edition'],
    description:
      'Hand-stitched Size 5 match football with textured microfiber PU panels and a high-retention butyl bladder.',
    specs: [
      { label: 'Size', value: 'Size 5 Official' },
      { label: 'Shell', value: 'Textured Microfiber PU' },
      { label: 'Stitching', value: 'Hand-Stitched' },
      { label: 'Bladder', value: 'Butyl Air-Lock' },
    ],
  },
  {
    id: 'tour-match-volleyball',
    code: '04 — VOLLEYBALL',
    name: 'Tour Match Leather Volleyball',
    category: 'Volleyball',
    specLine: 'Size 5 / 18-Panel micro-leather',
    pricePkr: 3900,
    imageUrl: '/images/catalog-volleyball.jpg',
    variantLabel: 'Select Edition',
    variants: ['Indoor / Outdoor Tour', 'Club Training'],
    description:
      '18-panel soft-touch composite micro-leather volleyball calibrated for true flight and clean forearm control.',
    specs: [
      { label: 'Panels', value: '18-Panel Aerodynamic' },
      { label: 'Cover', value: 'Micro-Leather PU' },
      { label: 'Weight', value: '260–280g Regulation' },
    ],
  },
  {
    id: 'hexa-grip-pack',
    code: '05 — ACCESSORIES',
    name: 'Pro Hexa Bat & Racket Grip Pack',
    category: 'Accessories',
    specLine: 'Set of 3 / Anti-slip compound',
    pricePkr: 850,
    imageUrl: '/images/hero-ball.jpg',
    variantLabel: 'Select Colorway',
    variants: ['Crimson & Burgundy', 'Ivory & Charcoal', 'Navy Pack'],
    description:
      'Tactile hexagonal shock-absorbing grips for confident bottom-hand control across humid match days.',
    specs: [
      { label: 'Pack', value: '3 Grips' },
      { label: 'Texture', value: 'Hexa Anti-Slip' },
    ],
  },
  {
    id: 'match-leather-ball',
    code: '06 — CRICKET',
    name: 'Match Grade Leather Ball',
    category: 'Cricket',
    specLine: '4-piece alum-tanned / 156g match weight',
    pricePkr: 2400,
    imageUrl: '/images/hero-ball.jpg',
    variantLabel: 'Select Color',
    variants: ['Red Match Leather', 'White Match Leather'],
    description:
      'Hand-stitched 4-piece alum-tanned leather cricket ball with a high-density cork core.',
    specs: [
      { label: 'Construction', value: '4-Piece Hand-Stitched' },
      { label: 'Weight', value: '156g Official' },
    ],
  },
];

export const CRAFTSMANSHIP_STEPS = [
  {
    num: '01',
    title: 'Seasoned Willow Selection',
    detail:
      'Hand-graded clefts tested for straight grain alignment and natural rebound.',
  },
  {
    num: '02',
    title: 'Precision Sweet-Spot Balance',
    detail:
      'Calibrated weight distribution from 1,160g to 1,210g for effortless pickup.',
  },
  {
    num: '03',
    title: 'Pre-Match Knocking & Oiling',
    detail:
      'Optional workshop preparation so your blade arrives match-ready.',
  },
];

export const FIELD_STORIES: FieldStory[] = [
  {
    id: 'lahore-academy',
    code: '01 — CLUB MATCH DAY',
    location: 'Lahore Cricket Academy',
    quote: '“The 1,180g pickup is incredibly balanced right out of the box.”',
    imageUrl: '/images/field-1.jpg',
  },
  {
    id: 'rawalpindi-trial',
    code: '02 — IN THE SHOWROOM',
    location: 'Rawalpindi Club Trial',
    quote: '“Hand-tested balance makes all the difference for competitive play.”',
    imageUrl: '/images/field-2.jpg',
  },
  {
    id: 'punjab-court',
    code: '03 — TOURNAMENT PLAY',
    location: 'Punjab Court Open',
    quote: '“Aero-Max racket delivers exceptional string tension and control.”',
    imageUrl: '/images/field-3.jpg',
  },
];

export const FOUNDER_PROOF = {
  quote:
    '“We don’t just sell equipment — we prep it, weigh it, and guarantee it for every inning.”',
  author: '— Salman Rehmani, Founder',
  stats: [
    { value: '15,000+', label: 'Matches Played' },
    { value: '400+', label: 'Clubs & Academies Supplied' },
  ],
};

export const TRUST_BAR: TrustItem[] = [
  {
    num: '01',
    title: 'Nationwide Delivery',
    subtitle: 'Tracked dispatch across Pakistan',
    icon: 'delivery',
  },
  {
    num: '02',
    title: 'Easy Exchanges',
    subtitle: '7-day policy for unused gear',
    icon: 'exchange',
  },
  {
    num: '03',
    title: 'COD & Bank Transfer',
    subtitle: 'Cash on delivery & secure transfer',
    icon: 'payment',
  },
  {
    num: '04',
    title: 'Quality Inspection',
    subtitle: 'Hand-checked before shipping',
    icon: 'inspection',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How do I choose the right cricket bat weight?',
    answer:
      'Most club and leather-ball players prefer 1,160g to 1,210g depending on backlift speed and sweet-spot preference.',
  },
  {
    id: 'faq-2',
    question: 'Do you offer pre-match knocking and oiling?',
    answer:
      'Yes, our workshop team offers hand-knocking and raw linseed oiling on request so your willow blade arrives ready for net sessions.',
  },
  {
    id: 'faq-3',
    question: 'What are the delivery timelines across Pakistan?',
    answer:
      'Orders dispatch within 24 hours and arrive in 2–4 working days across major cities (Lahore, Karachi, Islamabad, Rawalpindi, Sialkot) and 4–6 days elsewhere.',
  },
  {
    id: 'faq-4',
    question: 'Can I order bulk equipment for a club or academy?',
    answer:
      'Yes. We supply academies, schools, and tournament organizers with bulk pricing on match balls, bats, and court gear—reach out on WhatsApp for a direct quote.',
  },
];

export function formatPkr(amount: number): string {
  return `Rs. ${amount.toLocaleString('en-PK')}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}
