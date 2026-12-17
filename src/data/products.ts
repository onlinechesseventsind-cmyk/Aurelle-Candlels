import type { CollectionId } from './collections';

export type ProductBadge = 'Bestseller' | 'New Arrival' | 'Limited Edition' | 'Gift Ready';

export interface ProductSize {
  id: 'petite' | 'classic' | 'grand';
  label: string;
  weight: string;
  price: number;
  burnTime: string;
}

export interface ProductImage {
  src: string;
  alt: string;
}

export interface ProductNotes {
  top: string[];
  heart: string[];
  base: string[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  collection: CollectionId;
  tagline: string;
  description: string;
  notes: ProductNotes;
  noteLabels?: [string, string, string];
  ingredients: string[];
  sizes: ProductSize[];
  price: number;
  compareAtPrice?: number;
  rating: number;
  reviewCount: number;
  popularity: number;
  badge?: ProductBadge;
  createdAt: string;
  images: ProductImage[];
  tags: string[];
  isBestseller?: boolean;
}

/** Three considered sizes for our hand-poured candle range. */
function candleSizes(basePrice: number): ProductSize[] {
  const roundTo = (value: number, step: number) => Math.round(value / step) * step;
  return [
    {
      id: 'petite',
      label: 'Petite',
      weight: '120 g',
      price: roundTo(basePrice * 0.8, 50) - 1,
      burnTime: '25–30 hours',
    },
    {
      id: 'classic',
      label: 'Classic',
      weight: '220 g',
      price: basePrice,
      burnTime: '45–50 hours',
    },
    {
      id: 'grand',
      label: 'Grand',
      weight: '400 g',
      price: roundTo(basePrice * 1.6, 50) - 1,
      burnTime: '85–95 hours',
    },
  ];
}

function giftSizes(petite: [string, string, number], classic: [string, string, number], grand: [string, string, number]): ProductSize[] {
  return [
    { id: 'petite', label: petite[0], weight: petite[1], price: petite[2], burnTime: 'Ready to gift' },
    { id: 'classic', label: classic[0], weight: classic[1], price: classic[2], burnTime: 'Ready to gift' },
    { id: 'grand', label: grand[0], weight: grand[1], price: grand[2], burnTime: 'Ready to gift' },
  ];
}

const giftNoteLabels: [string, string, string] = ['Inside the Box', 'Also Included', 'And Finally'];
const candleNoteLabels: [string, string, string] = ['Top Notes', 'Heart Notes', 'Base Notes'];

export const products: Product[] = [
  {
    id: 'vanilla-dreams',
    slug: 'vanilla-dreams-candle',
    name: 'Vanilla Dreams Candle',
    collection: 'signature',
    tagline: 'Warm vanilla, soft as Sunday morning.',
    description:
      'A comforting blend of warm vanilla and soft sweetness. Madagascar vanilla is folded into tonka bean and creamy sandalwood for a scent that feels like your favourite knit blanket — familiar, gentle and quietly indulgent.',
    notes: {
      top: ['Madagascar Vanilla', 'Bourbon'],
      heart: ['Tonka Bean', 'Heliotrope'],
      base: ['Creamy Sandalwood', 'White Musk'],
    },
    noteLabels: candleNoteLabels,
    ingredients: [
      '100% natural soy wax, hand-poured in small batches',
      'Lead-free cotton wick',
      'Madagascar vanilla infusion & phthalate-free fragrance',
      'Reusable amber glass vessel',
    ],
    sizes: candleSizes(799),
    price: 799,
    rating: 4.9,
    reviewCount: 128,
    popularity: 98,
    badge: 'Bestseller',
    createdAt: '2024-08-12',
    isBestseller: true,
    images: [
      { src: '/images/p-vanilla-1.webp', alt: 'Vanilla Dreams candle glowing in an amber glass vessel with warm bokeh lights' },
      { src: '/images/collection-signature.webp', alt: 'Vanilla Dreams amber jar candle styled with cinnamon sticks' },
      { src: '/images/p-vanilla-2.webp', alt: 'Two lit Vanilla Dreams candles nestled among soft white faux fur' },
      { src: '/images/p-vanilla-3.webp', alt: 'A pair of Vanilla Dreams candles glowing on a calm grey surface' },
    ],
    tags: ['vanilla', 'sweet', 'warm', 'cozy', 'signature'],
  },
  {
    id: 'midnight-oud',
    slug: 'midnight-oud',
    name: 'Midnight Oud',
    collection: 'signature',
    tagline: 'Deep woods after dark.',
    description:
      'A sophisticated fragrance with deep woody notes. Smoky oud and black rose are lifted by a whisper of saffron, then grounded in cedar and amber. Light it after sunset and the whole room seems to slow down.',
    notes: {
      top: ['Saffron', 'Pink Pepper'],
      heart: ['Oud', 'Black Rose'],
      base: ['Smoked Cedar', 'Golden Amber'],
    },
    noteLabels: candleNoteLabels,
    ingredients: [
      '100% natural soy wax, hand-poured in small batches',
      'Lead-free cotton wick',
      'Oud accord, saffron & cedarwood essential oils',
      'Reusable smoked-glass vessel',
    ],
    sizes: candleSizes(1199),
    price: 1199,
    rating: 4.8,
    reviewCount: 94,
    popularity: 95,
    badge: 'Bestseller',
    createdAt: '2024-10-03',
    isBestseller: true,
    images: [
      { src: '/images/p-oud-1.webp', alt: 'Midnight Oud candle glowing in a dark amber jar against a moody backdrop' },
      { src: '/images/p-oud-2.webp', alt: 'Two Midnight Oud candles burning against a deep black background' },
      { src: '/images/p-oud-3.webp', alt: 'An extinguished Midnight Oud candle resting on dark textured stone' },
      { src: '/images/p-oud-4.webp', alt: 'Two lit amber candles from the Midnight Oud collection on a warm neutral surface' },
    ],
    tags: ['oud', 'woody', 'smoky', 'evening', 'signature', 'luxury'],
  },
  {
    id: 'golden-amber',
    slug: 'golden-amber',
    name: 'Golden Amber',
    collection: 'signature',
    tagline: 'A golden hour you can keep.',
    description:
      'Warm amber notes for a cozy and relaxing atmosphere. Sunlit bergamot melts into labdanum and golden amber, finishing with a soft veil of tonka and vanilla woods. Like the last warm light of the day, captured in wax.',
    notes: {
      top: ['Bergamot', 'Sweet Orange'],
      heart: ['Golden Amber', 'Labdanum'],
      base: ['Tonka Bean', 'Vanilla Woods'],
    },
    noteLabels: candleNoteLabels,
    ingredients: [
      '100% natural soy wax, hand-poured in small batches',
      'Lead-free cotton wick',
      'Amber resin, bergamot & tonka absolute',
      'Reusable fluted glass vessel',
    ],
    sizes: candleSizes(999),
    price: 999,
    rating: 4.8,
    reviewCount: 61,
    popularity: 90,
    badge: 'New Arrival',
    createdAt: '2025-11-02',
    isBestseller: true,
    images: [
      { src: '/images/p-amber-2.webp', alt: 'Golden Amber candle burning in a ribbed glass jar beside autumn blooms' },
      { src: '/images/lifestyle.webp', alt: 'Golden Amber ribbed pillar candle glowing beside pinecones and tea lights' },
      { src: '/images/p-amber-3.webp', alt: 'Golden Amber jar candle styled with winter greenery and pinecones' },
      { src: '/images/p-amber-4.webp', alt: 'Golden Amber candle resting on natural wood with foraged pine' },
    ],
    tags: ['amber', 'warm', 'cozy', 'golden', 'signature'],
  },
  {
    id: 'fig-cedar',
    slug: 'fig-cedar',
    name: 'Fig & Cedar',
    collection: 'signature',
    tagline: 'An orchard walk, bottled in amber.',
    description:
      'Green fig leaf and ripe orchard fig meet the dry elegance of Atlas cedar. A grounded, quietly green scent that makes even a small room feel spacious and calm.',
    notes: {
      top: ['Fig Leaf', 'Bergamot'],
      heart: ['Orchard Fig', 'Violet Leaf'],
      base: ['Atlas Cedar', 'Vetiver'],
    },
    noteLabels: candleNoteLabels,
    ingredients: [
      '100% natural soy wax, hand-poured in small batches',
      'Lead-free cotton wick',
      'Fig leaf, cedarwood & vetiver essential oils',
      'Reusable amber glass vessel',
    ],
    sizes: candleSizes(1049),
    price: 1049,
    rating: 4.7,
    reviewCount: 52,
    popularity: 82,
    createdAt: '2025-03-21',
    images: [
      { src: '/images/p-fig-1.webp', alt: 'Fig & Cedar candle in an amber jar against a soft green backdrop' },
      { src: '/images/hero.webp', alt: 'Fig & Cedar candle wrapped in jute and eucalyptus on rumpled linen' },
      { src: '/images/p-fig-3.webp', alt: 'Fig & Cedar candle styled with dried orange and winter spices' },
      { src: '/images/p-fig-4.webp', alt: 'Fig & Cedar amber vessel candle with fresh green leaves' },
    ],
    tags: ['fig', 'cedar', 'green', 'woody', 'fresh', 'signature'],
  },
  {
    id: 'rose-serenity',
    slug: 'rose-serenity',
    name: 'Rose Serenity',
    collection: 'floral',
    tagline: 'A rose garden at first light.',
    description:
      'A delicate floral fragrance inspired by blooming roses. Damask rose and dewy peony are softened with lychee and a base of clean white musk — romantic, airy and never overpowering.',
    notes: {
      top: ['Damask Rose', 'Lychee'],
      heart: ['Peony', 'Geranium'],
      base: ['Soft Musk', 'White Cedar'],
    },
    noteLabels: candleNoteLabels,
    ingredients: [
      '100% natural soy wax, hand-poured in small batches',
      'Lead-free cotton wick',
      'Damask rose absolute & phthalate-free fragrance',
      'Reusable blush glass vessel',
    ],
    sizes: candleSizes(899),
    price: 899,
    rating: 4.9,
    reviewCount: 112,
    popularity: 93,
    badge: 'Bestseller',
    createdAt: '2024-11-20',
    isBestseller: true,
    images: [
      { src: '/images/collection-floral.webp', alt: 'Rose Serenity pink candle surrounded by fresh blush roses and eucalyptus' },
      { src: '/images/p-rose-2.webp', alt: 'Rose Serenity candle glowing beside open books and garden roses' },
      { src: '/images/p-rose-3.webp', alt: 'Rose Serenity white candle jar alongside pink garden roses' },
      { src: '/images/p-rose-4.webp', alt: 'Rose Serenity candle surrounded by delicate white blossoms and soft greenery' },
    ],
    tags: ['rose', 'floral', 'romantic', 'fresh', 'floral collection'],
  },
  {
    id: 'peony-blush',
    slug: 'peony-blush',
    name: 'Peony Blush',
    collection: 'floral',
    tagline: 'Soft, powdered, impossibly pretty.',
    description:
      'Pink peony and mandarin open into a heart of tea rose and magnolia, resting on blonde woods and a touch of musk. A gentle, powdery floral for slow baths, fresh sheets and unhurried mornings.',
    notes: {
      top: ['Pink Peony', 'Mandarin'],
      heart: ['Tea Rose', 'Magnolia'],
      base: ['Blonde Woods', 'Skin Musk'],
    },
    noteLabels: candleNoteLabels,
    ingredients: [
      '100% natural soy wax, hand-poured in small batches',
      'Lead-free cotton wick',
      'Peony accord, magnolia & mandarin oils',
      'Reusable ivory glass vessel',
    ],
    sizes: candleSizes(949),
    price: 949,
    rating: 4.7,
    reviewCount: 38,
    popularity: 78,
    badge: 'New Arrival',
    createdAt: '2025-10-18',
    images: [
      { src: '/images/p-peony-1.webp', alt: 'Peony Blush candle in an ivory jar with pink roses and greenery' },
      { src: '/images/p-peony-2.webp', alt: 'Peony Blush candle surrounded by soft white and pink blossoms' },
      { src: '/images/p-peony-3.webp', alt: 'Peony Blush candle with pink glass and amber jar styled with flowers' },
      { src: '/images/p-peony-4.webp', alt: 'Peony Blush candle lit beside an open book and garden roses' },
    ],
    tags: ['peony', 'floral', 'blush', 'soft', 'floral collection'],
  },
  {
    id: 'white-gardenia',
    slug: 'white-gardenia',
    name: 'White Gardenia',
    collection: 'floral',
    tagline: 'Moonlit petals on clean linen.',
    description:
      'Creamy gardenia and night-blooming jasmine are brightened with green leaves and grounded in sandalwood. Elegant, white-floral and softly nostalgic — like a window left open on a summer night.',
    notes: {
      top: ['Gardenia', 'Green Leaves'],
      heart: ['Jasmine', 'Tuberose'],
      base: ['Sandalwood', 'White Amber'],
    },
    noteLabels: candleNoteLabels,
    ingredients: [
      '100% natural soy wax, hand-poured in small batches',
      'Lead-free cotton wick',
      'Gardenia accord, jasmine & sandalwood oils',
      'Reusable frosted glass vessel',
    ],
    sizes: candleSizes(899),
    price: 899,
    rating: 4.8,
    reviewCount: 47,
    popularity: 75,
    createdAt: '2025-01-30',
    images: [
      { src: '/images/p-gardenia-1.webp', alt: 'White Gardenia candles and white roses on a sunlit windowsill' },
      { src: '/images/p-gardenia-2.webp', alt: 'White Gardenia candle glowing beside garden roses and an open book' },
      { src: '/images/p-gardenia-3.webp', alt: 'Two White Gardenia candles glowing among soft white fur' },
      { src: '/images/p-rose-4.webp', alt: 'White Gardenia candle surrounded by white blossoms and eucalyptus' },
    ],
    tags: ['gardenia', 'jasmine', 'floral', 'white floral', 'floral collection'],
  },
  {
    id: 'hydrangea-mist',
    slug: 'hydrangea-mist',
    name: 'Hydrangea Mist',
    collection: 'floral',
    tagline: 'Sea air through blue blooms.',
    description:
      'A watercolour of a scent: hydrangea petals, sea salt and lily of the valley drifting over driftwood and soft musk. Clean, cooling and quietly luminous.',
    notes: {
      top: ['Hydrangea', 'Sea Salt'],
      heart: ['Lily of the Valley', 'Blue Iris'],
      base: ['Driftwood', 'Soft Musk'],
    },
    noteLabels: candleNoteLabels,
    ingredients: [
      '100% natural soy wax, hand-poured in small batches',
      'Lead-free cotton wick',
      'Hydrangea accord, sea salt & white musk',
      'Reusable blue-tinted glass vessel',
    ],
    sizes: candleSizes(849),
    price: 849,
    rating: 4.6,
    reviewCount: 33,
    popularity: 70,
    badge: 'Limited Edition',
    createdAt: '2025-06-14',
    images: [
      { src: '/images/p-hydrangea-1.webp', alt: 'Hydrangea Mist candle burning beside blue hydrangeas and an open book' },
      { src: '/images/p-hydrangea-2.webp', alt: 'Hydrangea Mist ivory jar candle surrounded by pink roses' },
      { src: '/images/p-hydrangea-3.webp', alt: 'Hydrangea Mist candle glowing in a small vessel on soft linen' },
      { src: '/images/p-peony-3.webp', alt: 'Hydrangea Mist candle styled with blush flowers and glass vessels' },
    ],
    tags: ['hydrangea', 'fresh', 'floral', 'sea salt', 'floral collection'],
  },
  {
    id: 'blanc-soy-candle',
    slug: 'blanc-soy-candle',
    name: 'Blanc Soy Candle',
    collection: 'minimalist',
    tagline: 'Clean linen. White tea. Nothing more.',
    description:
      'Our quietest candle. Clean cotton and white tea drift over blonde wood and musk in a matte ivory vessel that sits beautifully anywhere. The scent equivalent of a crisp, sun-dried shirt.',
    notes: {
      top: ['Clean Cotton', 'Bergamot'],
      heart: ['White Tea', 'Linen'],
      base: ['Blonde Wood', 'Soft Musk'],
    },
    noteLabels: candleNoteLabels,
    ingredients: [
      '100% natural soy wax, hand-poured in small batches',
      'Lead-free cotton wick',
      'White tea extract & phthalate-free fragrance',
      'Hand-glazed matte ceramic vessel',
    ],
    sizes: candleSizes(699),
    price: 699,
    rating: 4.8,
    reviewCount: 86,
    popularity: 84,
    createdAt: '2025-02-09',
    images: [
      { src: '/images/p-blanc-1.webp', alt: 'Blanc Soy Candle in a clear glass jar beside a small succulent' },
      { src: '/images/p-blanc-2.webp', alt: 'Blanc Soy Candle glowing in a small grey vessel on rumpled linen' },
      { src: '/images/p-blanc-3.webp', alt: 'Blanc Soy Candle in a frosted white vessel against a bright minimal backdrop' },
      { src: '/images/p-blanc-4.webp', alt: 'Blanc Soy Candle glowing beside fresh citrus slices on a peach backdrop' },
    ],
    tags: ['linen', 'clean', 'minimal', 'fresh', 'everyday', 'under 1000'],
  },
  {
    id: 'linea-sculptural-candle',
    slug: 'linea-sculptural-candle',
    name: 'Linea Sculptural Candle',
    collection: 'minimalist',
    tagline: 'A small piece of sculpture, made to melt.',
    description:
      'Hand-poured into a matte sculptural form, Linea is as much an object to display as a candle to burn. A soft, skin-like blend of white florals and amber makes it quietly addictive.',
    notes: {
      top: ['Bergamot Zest', 'Pear'],
      heart: ['White Florals', 'Orris'],
      base: ['Soft Amber', 'Cashmere Wood'],
    },
    noteLabels: candleNoteLabels,
    ingredients: [
      '100% natural soy wax, hand-poured in small batches',
      'Lead-free cotton wick',
      'White floral & amber accord, phthalate-free',
      'Sculptural vessel — wipe clean and keep as an object',
    ],
    sizes: candleSizes(1299),
    price: 1299,
    rating: 4.7,
    reviewCount: 29,
    popularity: 74,
    badge: 'New Arrival',
    createdAt: '2025-12-01',
    images: [
      { src: '/images/p-linea-1.webp', alt: 'Linea sculptural candle in a matte ceramic vessel shaped like a serene face' },
      { src: '/images/p-linea-2.webp', alt: 'A sculptural bubble candle styled beside its minimal box' },
      { src: '/images/p-linea-3.webp', alt: 'Linea sculptural candle styled beside a marble bust and book' },
      { src: '/images/collection-minimalist.webp', alt: 'A minimalist candle glowing on a stone pedestal in warm afternoon light' },
    ],
    tags: ['sculptural', 'minimal', 'decor', 'artistic', 'gifting'],
  },
  {
    id: 'stone-ribbed-pillar',
    slug: 'stone-ribbed-pillar',
    name: 'Stone Ribbed Pillar',
    collection: 'minimalist',
    tagline: 'Quiet texture, warm glow.',
    description:
      'A fluted pillar candle inspired by weathered stone and long shadows. Notes of sea salt, sage and cedar make it feel like a slow afternoon by the coast.',
    notes: {
      top: ['Sea Salt', 'Sage'],
      heart: ['Stone Lily', 'Fig'],
      base: ['Cedar', 'Ambrette Seed'],
    },
    noteLabels: candleNoteLabels,
    ingredients: [
      '100% natural soy wax, hand-poured in small batches',
      'Lead-free cotton wick',
      'Sage, sea salt & cedarwood oils',
      'Plaster pedestal sold separately',
    ],
    sizes: candleSizes(899),
    price: 899,
    rating: 4.8,
    reviewCount: 57,
    popularity: 79,
    createdAt: '2025-05-04',
    images: [
      { src: '/images/collection-minimalist.webp', alt: 'Stone Ribbed Pillar candle burning on a travertine pedestal against a sunlit wall' },
      { src: '/images/p-stone-2.webp', alt: 'Ribbed ivory pillar candle glowing beside citrus halves on a warm neutral backdrop' },
      { src: '/images/p-stone-3.webp', alt: 'A cluster of ivory pillar candles reflecting softly on a calm surface' },
      { src: '/images/p-blanc-2.webp', alt: 'A small candle glowing in a grey ceramic vessel on soft linen' },
    ],
    tags: ['stone', 'minimal', 'texture', 'earthy', 'decor'],
  },
  {
    id: 'nordic-pillar-set',
    slug: 'nordic-pillar-set',
    name: 'Nordic Pillar Set',
    collection: 'minimalist',
    tagline: 'Three heights, one calm table.',
    description:
      'A trio of hand-poured pillar candles in graduating heights, designed to be grouped together on a dining table, mantel or bedside ledge. Subtle birch, eucalyptus and warm resin fill the room as they burn.',
    notes: {
      top: ['Silver Birch', 'Eucalyptus'],
      heart: ['White Pine', 'Lavender'],
      base: ['Warm Resin', 'Cedar'],
    },
    noteLabels: candleNoteLabels,
    ingredients: [
      '100% natural soy wax, hand-poured in small batches',
      'Lead-free cotton wick',
      'Birch, eucalyptus & cedarwood oils',
      'Set of three unscented-finish pillar candles (lightly scented)',
    ],
    sizes: giftSizes(
      ['Petite Trio', '3 candles · 15–20 cm', 1099],
      ['Classic Trio', '3 candles · 20–25 cm', 1499],
      ['Grand Trio', '3 candles · 25–35 cm', 2399],
    ),
    price: 1499,
    rating: 4.9,
    reviewCount: 41,
    popularity: 73,
    createdAt: '2025-09-12',
    images: [
      { src: '/images/p-nordic-1.webp', alt: 'Nordic Pillar Set of three ivory pillar candles in soft daylight' },
      { src: '/images/p-nordic-2.webp', alt: 'Ivory pillar candles reflecting on a warm neutral surface' },
      { src: '/images/p-nordic-3.webp', alt: 'A minimalist ribbed candle glowing on a stone pedestal' },
      { src: '/images/p-blanc-2.webp', alt: 'A small candle glowing in a grey ceramic vessel on linen' },
    ],
    tags: ['pillar', 'minimal', 'set', 'decor', 'gifting'],
  },
  {
    id: 'aurelle-gift-box',
    slug: 'the-aurelle-gift-box',
    name: 'The Aurelle Gift Box',
    collection: 'gift',
    tagline: 'Our three most-loved scents, wrapped in ivory and gold.',
    description:
      'The easiest way to say you care. Our signature woven gift box holds three hand-poured favourites — Vanilla Dreams, Rose Serenity and Golden Amber — nestled in soft ivory shred, tied with a satin ribbon and finished with a wax seal. Add a handwritten note at checkout, always complimentary.',
    notes: {
      top: ['Vanilla Dreams Candle', '120 g · 25–30 hours'],
      heart: ['Rose Serenity Candle', '120 g · 25–30 hours'],
      base: ['Golden Amber Candle', '120 g · 25–30 hours'],
    },
    noteLabels: giftNoteLabels,
    ingredients: [
      'Three hand-poured soy wax candles (120 g each)',
      'Signature woven gift box with ivory shred',
      'Cream satin ribbon & gold wax seal',
      'Complimentary handwritten gift note on request',
    ],
    sizes: giftSizes(
      ['Petite Box', '3 × 80 g candles', 1699],
      ['Classic Box', '3 × 120 g candles', 1999],
      ['Grand Box', '3 × 220 g candles', 2999],
    ),
    price: 1999,
    compareAtPrice: 2299,
    rating: 4.9,
    reviewCount: 36,
    popularity: 80,
    badge: 'Gift Ready',
    createdAt: '2025-08-01',
    images: [
      { src: '/images/p-giftbox-1.webp', alt: 'The Aurelle Gift Box arranged in a woven tray with a cream satin bow and candle' },
      { src: '/images/p-giftbox-2.webp', alt: 'A blush gift box with a candle and soft ribbon detailing' },
      { src: '/images/p-giftbox-3.webp', alt: 'A curated collection of Aurelle candles and a reed diffuser ready for gifting' },
      { src: '/images/p-ritual-2.webp', alt: 'A flat lay of Aurelle candles, diffuser and gift packaging in warm neutral tones' },
    ],
    tags: ['gift', 'box', 'set', 'bestsellers', 'wedding', 'corporate'],
  },
  {
    id: 'evening-ritual-set',
    slug: 'evening-ritual-set',
    name: 'Evening Ritual Set',
    collection: 'gift',
    tagline: 'Everything you need to switch off.',
    description:
      'A complete wind-down ritual in one beautiful box: Midnight Oud candle, a natural reed diffuser and a linen mist to carry the scent from room to room. For the person who never quite stops — this is permission to.',
    notes: {
      top: ['Midnight Oud Candle', '220 g · 45–50 hours'],
      heart: ['Reed Diffuser', '100 ml · lasts up to 8 weeks'],
      base: ['Room & Linen Mist', '100 ml · alcohol-free'],
    },
    noteLabels: giftNoteLabels,
    ingredients: [
      'Midnight Oud soy candle (220 g)',
      'Natural rattan reed diffuser (100 ml)',
      'Alcohol-free room & linen mist (100 ml)',
      'Signature ivory keepsake box with satin ribbon',
    ],
    sizes: giftSizes(
      ['Petite Set', 'Candle 120 g + Mist 50 ml', 1899],
      ['Classic Set', 'Candle 220 g + Diffuser + Mist', 2499],
      ['Grand Set', 'Candle 400 g + Diffuser + Mist + Refill', 3299],
    ),
    price: 2499,
    compareAtPrice: 2999,
    rating: 4.9,
    reviewCount: 28,
    popularity: 77,
    badge: 'Gift Ready',
    createdAt: '2025-07-19',
    images: [
      { src: '/images/p-ritual-1.webp', alt: 'Evening Ritual Set of Aurelle candles, reed diffuser and room mist on a white backdrop' },
      { src: '/images/p-ritual-2.webp', alt: 'Evening Ritual Set contents arranged in a warm neutral flat lay' },
      { src: '/images/p-ritual-3.webp', alt: 'A candle jar resting on satin fabric in soft light' },
      { src: '/images/p-giftbox-1.webp', alt: 'The Evening Ritual Set presented in a woven gift tray with a satin ribbon' },
    ],
    tags: ['gift', 'set', 'ritual', 'diffuser', 'oud', 'luxury'],
  },
  {
    id: 'golden-hour-gift-set',
    slug: 'golden-hour-gift-set',
    name: 'Golden Hour Gift Set',
    collection: 'gift',
    tagline: 'Two warm classics, one golden moment.',
    description:
      'Golden Amber and Rose Serenity paired in our signature blush keepsake box, finished with a small brass wick trimmer for the perfect burn. A fail-safe gift for housewarmings, thank-yous and just because.',
    notes: {
      top: ['Golden Amber Candle', '120 g · 25–30 hours'],
      heart: ['Rose Serenity Candle', '120 g · 25–30 hours'],
      base: ['Brass Wick Trimmer', 'For a clean, even burn'],
    },
    noteLabels: giftNoteLabels,
    ingredients: [
      'Golden Amber soy candle (120 g)',
      'Rose Serenity soy candle (120 g)',
      'Brass wick trimmer',
      'Blush keepsake box with cream ribbon & gift note',
    ],
    sizes: giftSizes(
      ['Petite Duo', '2 × 80 g candles', 1299],
      ['Classic Duo', '2 × 120 g candles + trimmer', 1699],
      ['Grand Duo', '2 × 220 g candles + trimmer', 2499],
    ),
    price: 1699,
    compareAtPrice: 1999,
    rating: 4.8,
    reviewCount: 22,
    popularity: 72,
    badge: 'Limited Edition',
    createdAt: '2025-11-28',
    images: [
      { src: '/images/p-goldenhour-1.webp', alt: 'Golden Hour Gift Set blush keepsake box beside a lit candle' },
      { src: '/images/p-goldenhour-2.webp', alt: 'Golden Hour Gift Set contents arranged in a warm neutral flat lay' },
      { src: '/images/p-goldenhour-3.webp', alt: 'An amber jar candle styled with winter greenery' },
      { src: '/images/p-giftbox-1.webp', alt: 'Golden Hour Gift Set wrapped in a woven tray with satin ribbon' },
    ],
    tags: ['gift', 'set', 'housewarming', 'amber', 'rose', 'limited'],
  },
  {
    id: 'bestsellers-trio',
    slug: 'the-bestsellers-trio',
    name: 'The Bestsellers Trio',
    collection: 'gift',
    tagline: 'Three cult favourites. One very good decision.',
    description:
      'Can’t choose? Start with the ones everyone else does. Vanilla Dreams, Midnight Oud and Rose Serenity arrive together in our ivory gift box — the perfect introduction to Aurelle, or a very welcome gift for someone new to the ritual.',
    notes: {
      top: ['Vanilla Dreams Candle', '120 g · 25–30 hours'],
      heart: ['Midnight Oud Candle', '120 g · 25–30 hours'],
      base: ['Rose Serenity Candle', '120 g · 25–30 hours'],
    },
    noteLabels: giftNoteLabels,
    ingredients: [
      'Three hand-poured soy wax candles (120 g each)',
      'Signature ivory gift box with soft shred',
      'Satin ribbon & gold wax seal',
      'Complimentary handwritten gift note on request',
    ],
    sizes: giftSizes(
      ['Petite Trio', '3 × 80 g candles', 1799],
      ['Classic Trio', '3 × 120 g candles', 2199],
      ['Grand Trio', '3 × 220 g candles', 3299],
    ),
    price: 2199,
    compareAtPrice: 2599,
    rating: 4.9,
    reviewCount: 64,
    popularity: 88,
    badge: 'Bestseller',
    createdAt: '2025-09-25',
    images: [
      { src: '/images/p-trio-1.webp', alt: 'The Bestsellers Trio candle collection styled in a neutral flat lay' },
      { src: '/images/p-trio-2.webp', alt: 'An Aurelle candle and diffuser collection arranged for gifting' },
      { src: '/images/p-trio-3.webp', alt: 'Two lit amber glass candles glowing on a soft neutral surface' },
      { src: '/images/p-trio-4.webp', alt: 'A Vanilla Dreams candle glowing warmly in an amber glass jar' },
    ],
    tags: ['gift', 'trio', 'bestsellers', 'set', 'starter'],
  },
];

export const productsById = new Map(products.map((product) => [product.id, product]));
export const productsBySlug = new Map(products.map((product) => [product.slug, product]));

export function getProductById(id: string): Product | undefined {
  return productsById.get(id);
}

export function getProductBySlug(slug: string): Product | undefined {
  return productsBySlug.get(slug);
}

export function getCollectionProducts(collectionId: CollectionId): Product[] {
  return products.filter((product) => product.collection === collectionId);
}

export function getBestsellers(limit = 4): Product[] {
  return products
    .filter((product) => product.isBestseller)
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, limit);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCollection = products.filter(
    (candidate) => candidate.collection === product.collection && candidate.id !== product.id,
  );
  const others = products.filter(
    (candidate) => candidate.collection !== product.collection && candidate.id !== product.id,
  );
  return [...sameCollection, ...others]
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, limit);
}

export function getDefaultSize(product: Product): ProductSize {
  return product.sizes.find((size) => size.id === 'classic') ?? product.sizes[0];
}

export function getProductPriceRange(product: Product): [number, number] {
  const prices = product.sizes.map((size) => size.price);
  return [Math.min(...prices), Math.max(...prices)];
}

export const PRICE_BOUNDS = {
  min: Math.min(...products.flatMap((product) => product.sizes.map((size) => size.price))),
  max: Math.max(...products.flatMap((product) => product.sizes.map((size) => size.price))),
};
