export interface JournalBlock {
  type: 'paragraph' | 'heading' | 'quote';
  text: string;
}

export interface JournalPost {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  author: string;
  content: JournalBlock[];
}

export const journalPosts: JournalPost[] = [
  {
    slug: 'the-art-of-the-evening-ritual',
    title: 'The Art of the Evening Ritual',
    category: 'Rituals',
    readTime: '5 min read',
    date: '2026-01-16',
    excerpt:
      'How a single lit candle can mark the end of a busy day — and why small, repeated rituals matter more than grand ones.',
    image: '/images/journal-ritual.webp',
    imageAlt: 'A bedside scene with two glowing candles, a cup of tea and a pinecone on soft linen',
    author: 'Aurelle Journal',
    content: [
      {
        type: 'paragraph',
        text: 'There is a particular kind of quiet that arrives when the day is done and the house begins to settle. The emails stop. The kettle clicks off. Outside, the street softens into evening. It is a narrow window of time, maybe twenty minutes, and most of us scroll straight through it.',
      },
      {
        type: 'paragraph',
        text: 'A ritual does not need to be elaborate to be effective. In fact, the most enduring ones are almost childishly simple: a match struck, a wick caught, a familiar scent rising slowly into the room. The gesture itself becomes a signal — to your mind as much as your home — that the pace is allowed to change.',
      },
      { type: 'heading', text: 'Begin with a cue' },
      {
        type: 'paragraph',
        text: 'Behavioural scientists call it a “habit loop”: cue, routine, reward. Lighting a candle is a beautifully tactile cue. You see the flame, hear the faint crackle of the wood wick, and within moments you smell something warm and recognisable. Without saying a word, it tells your nervous system that wind-down has begun.',
      },
      {
        type: 'quote',
        text: 'The smallest rituals are often the ones that hold us together.',
      },
      { type: 'heading', text: 'Make it sensory, not ceremonial' },
      {
        type: 'paragraph',
        text: 'The goal is not a perfectly styled home or a fifteen-step routine. It is simply to give your attention to something pleasant for a few minutes. Lower the lights. Put your phone in another room. Let the candle do the work of transforming an ordinary Tuesday into something that feels deliberate.',
      },
      {
        type: 'paragraph',
        text: 'Choose a scent that you use only for this time of day — something warm and grounding for the evening, perhaps vanilla, amber or a soft woody oud. Over weeks, the association deepens. One match, and your shoulders drop before the flame has even caught.',
      },
      { type: 'heading', text: 'A few notes on burning well' },
      {
        type: 'paragraph',
        text: 'Trim the wick to about 5 mm before every burn. Let the first burn last long enough for the melt pool to reach the edge of the vessel — for our Classic size, that is around two hours. Then blow it out gently, or use a snuffer if you have one, and let the smoke clear before relighting. A well-cared-for candle rewards you with a cleaner, longer, more even glow.',
      },
      {
        type: 'paragraph',
        text: 'Tonight, when the day finally lets go, strike a match. Twenty minutes is enough.',
      },
    ],
  },
  {
    slug: 'inside-the-pouring-room',
    title: 'Inside the Pouring Room: How an Aurelle Candle Is Born',
    category: 'Craft',
    readTime: '6 min read',
    date: '2025-12-08',
    excerpt:
      'From the first fragrance trial to the final wax seal — a slow, hands-on journey through our small-batch process.',
    image: '/images/story-craft.webp',
    imageAlt: 'Artisan lighting a hand-dipped candle on a linen-covered table beside fresh bread',
    author: 'Aurelle Atelier',
    content: [
      {
        type: 'paragraph',
        text: 'Our pouring room is the smallest room in the studio, and it is also the warmest. On pouring days it smells of melted soy wax, cedarwood and whatever new accord our perfumer has been perfecting that week. There are no large machines here — just temperature probes, glass pitchers, a long steel bench and a great deal of patience.',
      },
      { type: 'heading', text: 'It starts with a memory' },
      {
        type: 'paragraph',
        text: 'Every scent begins as a sentence rather than a formula. “The feeling of a linen shirt drying in the sun.” “A library after rain.” “The last hour of a beach day.” Our perfumer translates those feelings into accords, and we test them on skin, on fabric and — most importantly — in wax, because a fragrance that sings from a bottle can change completely once it meets a flame.',
      },
      {
        type: 'quote',
        text: 'A candle should smell beautiful unlit, but it should feel like something else entirely when it burns.',
      },
      { type: 'heading', text: 'Small batches, exact temperatures' },
      {
        type: 'paragraph',
        text: 'We pour in batches of around eighty candles. The soy wax is melted slowly to 75°C, cooled to the fragrance’s ideal binding temperature and stirred in gently for two full minutes. Too hot and the delicate top notes vanish; too cool and the oil separates. It is the least glamorous part of the process and the one that makes the biggest difference.',
      },
      {
        type: 'paragraph',
        text: 'Each wick is centred by hand and held in place until the wax sets. Then the candles rest for ten to fourteen days in a cool, dark curing room. This resting period lets the fragrance bind fully with the wax, which is why an Aurelle candle smells noticeably richer on its seventh day than on its first.',
      },
      { type: 'heading', text: 'Finished by hand' },
      {
        type: 'paragraph',
        text: 'The final step is our favourite. Labels are smoothed on one at a time, wicks are trimmed to exactly 5 mm, and every vessel is wiped, wrapped in tissue and tucked into its box. If the order includes a gift note, one of us writes it by hand before the ribbon is tied.',
      },
      {
        type: 'paragraph',
        text: 'It is slow work. We think that is the point.',
      },
    ],
  },
  {
    slug: 'a-beginners-guide-to-layering-scents',
    title: 'A Beginner’s Guide to Layering Scents at Home',
    category: 'Fragrance',
    readTime: '4 min read',
    date: '2025-11-11',
    excerpt:
      'A candle in every room is lovely. A considered scent story is unforgettable. Here is how to build one without overwhelm.',
    image: '/images/hero.webp',
    imageAlt: 'A lit candle in a glass jar wrapped with jute, eucalyptus and dried orange on rumpled linen',
    author: 'Aurelle Journal',
    content: [
      {
        type: 'paragraph',
        text: 'Scent is the quickest way to change how a room feels, and layering is simply the art of choosing how you want to feel as you move through your home. The trick is restraint: think of a scent story with a beginning, a middle and a soft ending, not a department store perfume hall.',
      },
      { type: 'heading', text: 'Start with one anchor scent' },
      {
        type: 'paragraph',
        text: 'Pick the fragrance family you want your home to be known for. Warm and woody? Make Midnight Oud or Golden Amber your anchor. Clean and airy? Blanc Soy Candle. Soft and romantic? Rose Serenity or Peony Blush. Use your anchor in the room where you spend the most time.',
      },
      { type: 'heading', text: 'Pair within the same family' },
      {
        type: 'paragraph',
        text: 'Layering works best when scents share a common thread. Vanilla Dreams sits beautifully beside Golden Amber — both have tonka and soft woods in their base. Rose Serenity and Peony Blush share a powdery floral heart. If two scents have nothing in common, keep them in separate rooms rather than burning them together.',
      },
      {
        type: 'quote',
        text: 'The goal is a whisper that follows you from room to room, not a shout at the front door.',
      },
      { type: 'heading', text: 'Create a gentle transition' },
      {
        type: 'paragraph',
        text: 'Light your brightest, freshest scent in the morning — something citrusy or green like Fig & Cedar. As afternoon fades, move to a floral or a soft linen blend. In the evening, let amber, vanilla or oud take over. Even without realising it, guests feel this rhythm and read it as calm.',
      },
      { type: 'heading', text: 'Keep it light' },
      {
        type: 'paragraph',
        text: 'One candle per room is almost always enough. If you want a second layer, a linen mist on the curtains or a reed diffuser by the doorway adds depth without competing with the flame. Open a window for ten minutes before lighting — fresh air resets your nose and helps the first notes sing.',
      },
    ],
  },
  {
    slug: 'the-quiet-luxury-of-giving-something-thoughtful',
    title: 'The Quiet Luxury of Giving Something Thoughtful',
    category: 'Gifting',
    readTime: '4 min read',
    date: '2025-10-02',
    excerpt:
      'Why a beautifully wrapped candle says more than another object — and how to choose the right one for every person on your list.',
    image: '/images/p-giftbox-1.webp',
    imageAlt: 'An Aurelle gift set with a candle, linen-bound notebook and cream satin bow in a woven tray',
    author: 'Aurelle Journal',
    content: [
      {
        type: 'paragraph',
        text: 'The best gifts are not the most expensive ones. They are the ones that tell someone you have been paying attention. A candle is a particularly generous choice because it cannot be used up in a moment — it asks the receiver to slow down, to make a small ceremony of an ordinary evening.',
      },
      { type: 'heading', text: 'Match the scent to the person' },
      {
        type: 'paragraph',
        text: 'Think about the spaces they love rather than the perfume they wear. The friend who always has fresh flowers on the table will adore Rose Serenity or Peony Blush. The one whose home is all linen and pale wood will feel instantly at home with Blanc Soy Candle. For the person who claims not to like fragrance, Midnight Oud or Fig & Cedar is usually the one that changes their mind.',
      },
      {
        type: 'quote',
        text: 'A thoughtful gift does not shout. It lingers — long after the ribbon has been untied.',
      },
      { type: 'heading', text: 'Let the wrapping do some of the talking' },
      {
        type: 'paragraph',
        text: 'Our gift sets arrive ready to give: ivory keepsake boxes, soft tissue, satin ribbon and a real wax seal embossed with our flame emblem. If you are sending directly to the recipient, we include your message on a handwritten card and leave the invoice out.',
      },
      { type: 'heading', text: 'A note that makes it personal' },
      {
        type: 'paragraph',
        text: 'A single line is enough. “For slow Sundays.” “For your new home.” “For you, because you always take care of everyone else.” It is the detail people remember, and it takes less than a minute to add at checkout.',
      },
      {
        type: 'paragraph',
        text: 'And if you truly cannot decide? The Aurelle Gift Box or Bestsellers Trio lets them discover three of our most-loved scents — a gift that unfolds over many evenings.',
      },
    ],
  },
];

export function getJournalPost(slug: string | undefined): JournalPost | undefined {
  return journalPosts.find((post) => post.slug === slug);
}

export function formatJournalDate(date: string): string {
  return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }).format(
    new Date(`${date}T00:00:00`),
  );
}
