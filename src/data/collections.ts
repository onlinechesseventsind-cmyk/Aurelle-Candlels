export type CollectionId = 'signature' | 'floral' | 'minimalist' | 'gift';

export interface Collection {
  id: CollectionId;
  index: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  image: string;
  imageAlt: string;
  notes: string[];
}

export const collections: Collection[] = [
  {
    id: 'signature',
    index: '01',
    name: 'Signature Scents',
    tagline: 'Warm, woody & endlessly comforting.',
    description: 'Our most-loved blends, layered slowly and poured in small batches.',
    longDescription:
      'The scents that started it all. Each Signature blend is built around a single, memorable feeling — the creaminess of vanilla, the depth of oud, the glow of amber — then softened with naturals until it feels like home. Never loud. Always lingering.',
    image: '/images/collection-signature.webp',
    imageAlt: 'A lit amber glass Aurelle candle beside cinnamon and soft winter greenery',
    notes: ['Vanilla', 'Oud', 'Amber', 'Fig & Cedar'],
  },
  {
    id: 'floral',
    index: '02',
    name: 'Floral Collection',
    tagline: 'Soft petals, captured at first bloom.',
    description: 'Romantic florals with a modern restraint — never sweet, always sophisticated.',
    longDescription:
      'We source floral absolutes and pair them with clean woods, sea salt and soft musk so every petal feels freshly cut rather than perfumed. These are florals for people who thought they did not like florals.',
    image: '/images/collection-floral.webp',
    imageAlt: 'A blush pink candle surrounded by fresh roses and eucalyptus',
    notes: ['Rose', 'Peony', 'Gardenia', 'Hydrangea'],
  },
  {
    id: 'minimalist',
    index: '03',
    name: 'Minimalist Candles',
    tagline: 'Quiet forms. Considered details.',
    description: 'Sculptural silhouettes and clean scents designed to disappear beautifully into your space.',
    longDescription:
      'Less, but warmer. Our Minimalist pieces are shaped by hand in matte ceramic and ribbed soy wax, with single-note scents that never compete for attention. They look as considered unlit as they do by candlelight.',
    image: '/images/collection-minimalist.webp',
    imageAlt: 'A minimal ivory candle burning on a stone pedestal against a warm beige wall',
    notes: ['Sculptural wax', 'Matte ceramics', 'Clean linens', 'Quiet rituals'],
  },
  {
    id: 'gift',
    index: '04',
    name: 'Gift Collections',
    tagline: 'A little ritual, beautifully wrapped.',
    description: 'Ready-to-give sets in our signature ivory and gold, with a handwritten note on request.',
    longDescription:
      'Some feelings are hard to say. We wrap them instead. Every gift set arrives nested in tissue, tied with a satin ribbon and sealed with real wax, with a handwritten card added at no extra cost. Thoughtful from the first glance to the final ember.',
    image: '/images/collection-gift.webp',
    imageAlt: 'An Aurelle gift set arranged in a woven tray with a cream satin bow',
    notes: ['Gift-ready wrap', 'Handwritten note', 'Curated sets', 'Pan-India delivery'],
  },
];

export function getCollection(id: string | null | undefined): Collection | undefined {
  return collections.find((collection) => collection.id === id);
}

export function getCollectionName(id: CollectionId): string {
  return collections.find((collection) => collection.id === id)?.name ?? 'Aurelle';
}
