import { BeautyService, PortfolioLook } from '../types';
import { STUDIO_CONFIG } from '../config/studioConfig';

export const BEAUTY_SERVICES: BeautyService[] = [
  {
    id: 'bridal',
    title: 'Bridal Makeup',
    shortTagline: 'Look stunning on your special day.',
    description:
      'Timeless, long-wearing bridal artistry tailored for traditional weddings, white weddings, bridal party glam, and carefully coordinated touch-up arrangements throughout your celebration.',
    highlights: [
      'Traditional wedding makeup tailored to cultural attire and coral or bead accents',
      'White wedding makeup designed for luminous photography and long-wear comfort',
      'Coordinated bridal party makeup for bridesmaids and mothers of the day',
      'Scheduled touch-up arrangements between ceremony and reception',
    ],
    image: '/images/service-bridal.png',
    imageAlt: 'Nigerian bride with radiant bridal makeup, sculpted brows, and crystal hairpiece',
    priceDisplay: STUDIO_CONFIG.pricingNotice,
  },
  {
    id: 'event',
    title: 'Event Makeup',
    shortTagline: 'Turn heads at every event.',
    description:
      'Polished, occasion-ready makeup crafted for birthdays, dinner events, parties, photoshoots, and milestone celebrations with a complexion finish suited to your skin tone.',
    highlights: [
      'Birthday makeup in soft glam or bold evening tones',
      'Dinner events and formal evening celebrations',
      'Parties and festive social gatherings',
      'Editorial photoshoots and studio portraits',
    ],
    image: '/images/service-event.png',
    imageAlt: 'Nigerian woman with luminous event makeup, soft shimmer lids, and glossy lips',
    priceDisplay: STUDIO_CONFIG.pricingNotice,
  },
  {
    id: 'gele',
    title: 'Gele Tying',
    shortTagline: 'Elegant styles, perfectly tied.',
    description:
      'Structured, comfortable gele artistry shaped to complement your facial features and outfit silhouette for traditional ceremonies, bridal appearances, and special events.',
    highlights: [
      'Traditional wedding gele styling with crisp, balanced pleats',
      'Bridal gele tying styled to frame bridal jewellery and makeup',
      'Event gele tying in classic fan, layered, or modern silhouettes',
      'Secure, comfortable pinning for all-day wear',
    ],
    image: '/images/service-gele.png',
    imageAlt: 'Nigerian woman wearing neatly pleated deep burgundy gele with complementary makeup',
    priceDisplay: STUDIO_CONFIG.pricingNotice,
  },
  {
    id: 'training',
    title: 'Makeup Lessons and Professional Training',
    shortTagline: 'Learn, practice, and grow.',
    description:
      'Structured, hands-on beauty education covering beginner lessons, personal everyday makeup, practical brush techniques, and comprehensive professional training.',
    highlights: [
      'Beginner lessons with guided skin preparation and product selection',
      'Personal makeup education for confident everyday self-application',
      'Practical techniques covering complexion matching, brows, and eye artistry',
      'Professional training tracks for aspiring bridal and event makeup artists',
    ],
    image: '/images/service-training.png',
    imageAlt: 'Makeup artist applying detailed eye shadow with brush during makeup lesson',
    priceDisplay: STUDIO_CONFIG.pricingNotice,
  },
];

export const PORTFOLIO_LOOKS: PortfolioLook[] = [
  {
    id: 'look-1',
    title: 'White Wedding Lace & Tiara Bridal Look',
    category: 'Bridal',
    image: '/images/gallery-01.png',
    alt: 'Nigerian bride in white lace veil and tiara with glowing soft bridal makeup',
    caption: 'Luminous skin finish with soft plum shimmer eyes and balanced bridal lip gloss.',
  },
  {
    id: 'look-2',
    title: 'Warm Honey Soft Glam Transformation',
    category: 'Natural Makeup',
    image: '/images/gallery-02.png',
    alt: 'Nigerian woman with natural-finish radiant skin and subtle soft glam makeup',
    caption: 'Skin-first complexion blending with delicate winged liner and warm nude lips.',
  },
  {
    id: 'look-3',
    title: 'Burgundy Pleated Traditional Gele & Glam',
    category: 'Gele',
    image: '/images/gallery-03.png',
    alt: 'Nigerian woman wearing structured burgundy gele with radiant traditional makeup',
    caption: 'Structured burgundy gele paired with rich rose-gold eyeshadow and soft highlight.',
  },
  {
    id: 'look-4',
    title: 'Evening Dinner Satin Glam',
    category: 'Event Glam',
    image: '/images/gallery-04.png',
    alt: 'Nigerian woman styled with sleek evening glam makeup and defined lashes',
    caption: 'Refined evening glam designed for dinner celebrations and studio portraits.',
  },
  {
    id: 'look-5',
    title: 'Sculpted Reception Updo & Glow',
    category: 'Traditional',
    image: '/images/gallery-05.png',
    alt: 'Nigerian woman with sculpted bun, statement earrings, and glowing reception makeup',
    caption: 'Long-wear reception complexion with warm bronze sculpting and glossy rose lips.',
  },
  {
    id: 'look-6',
    title: 'Soft Editorial Glow Look',
    category: 'Natural Makeup',
    image: '/images/gallery-06.png',
    alt: 'Nigerian woman with soft rose editorial makeup and smooth skin finish',
    caption: 'Fresh, softly diffused blush and satin complexion for daytime events.',
  },
];

export const TRAINING_INTEREST_OPTIONS = [
  'Basic makeup',
  'Bridal makeup',
  'Traditional makeup',
  'Event makeup',
  'Gele tying',
  'Professional techniques',
  'Complete training',
] as const;
