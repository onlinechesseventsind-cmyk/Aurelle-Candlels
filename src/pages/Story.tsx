import { Link } from 'react-router-dom';
import { ArrowUpRight, Droplets, Flame, Leaf, Package } from 'lucide-react';
import { usePageMeta } from '../lib/seo';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';

const steps = [
  {
    number: '01',
    title: 'We source slowly',
    copy: 'Natural soy wax from trusted suppliers, cotton wicks and fine fragrance oils blended in small quantities so nothing sits on a shelf waiting to be used.',
  },
  {
    number: '02',
    title: 'We blend by nose',
    copy: 'Every scent is tested, tweaked and tested again — sometimes forty or fifty times — until it smells the way a memory feels.',
  },
  {
    number: '03',
    title: 'We pour by hand',
    copy: 'Wax is melted in small batches, scented at the exact right temperature and poured into each vessel by hand, one careful ladle at a time.',
  },
  {
    number: '04',
    title: 'We finish with care',
    copy: 'Each candle rests, is trimmed, inspected and wrapped in tissue. Then it is boxed with a note, sealed with wax and sent on its way to you.',
  },
];

const ingredients = [
  {
    icon: Leaf,
    title: 'Natural Soy Wax',
    copy: 'A renewable, biodegradable wax that burns cooler, slower and more cleanly than paraffin — holding fragrance beautifully.',
  },
  {
    icon: Flame,
    title: 'Lead-Free Cotton Wicks',
    copy: 'Unbleached cotton wicks that curl gently as they burn for a steady, soot-free flame in every size.',
  },
  {
    icon: Droplets,
    title: 'Phthalate-Free Fragrance',
    copy: 'Fine fragrance oils and natural essences, blended without parabens or phthalates, and never tested on animals.',
  },
  {
    icon: Package,
    title: 'Considered Packaging',
    copy: 'Recyclable cartons, honeycomb paper cushioning and reusable glass vessels. No plastic, no waste, no shortcuts.',
  },
];

const stats = [
  { value: '2019', label: 'The year of our first pour' },
  { value: '80', label: 'Candles in every small batch' },
  { value: '100%', label: 'Natural soy wax, always' },
  { value: '0', label: 'Paraffin, phthalates or plastic' },
];

export default function Story() {
  usePageMeta(
    'Our Story',
    'The story of Aurelle Candles — a small-batch home fragrance studio hand-pouring natural soy candles in India since 2019.',
  );

  return (
    <div className="bg-ivory">
      {/* Hero */}
      <section className="relative overflow-hidden pb-16 pt-32 sm:pb-20 sm:pt-40 lg:pb-24 lg:pt-44">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] rounded-full opacity-70"
          style={{ background: 'radial-gradient(circle, rgba(230,216,197,0.9) 0%, transparent 68%)' }}
        />
        <div className="shell relative">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.18em] text-muted">
            <Link to="/" className="transition-colors hover:text-ink">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink">Our Story</span>
          </nav>

          <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-7">
              <p className="eyebrow text-brown">
                <span className="h-px w-7 bg-gold" aria-hidden="true" />
                Est. 2019 · Hand-poured in India
              </p>
              <h1 className="mt-5 font-serif text-[2.8rem] font-medium leading-[0.97] tracking-[-0.02em] text-ink sm:text-[3.9rem] lg:text-[4.9rem] xl:text-[5.4rem]">
                More Than a Candle.
                <br />
                <em className="font-light italic text-brown">A Feeling.</em>
              </h1>
            </div>
            <div className="lg:col-span-5 lg:pb-2">
              <p className="max-w-md text-[15px] font-light leading-[1.9] text-muted">
                We believe the smallest moments can create the most beautiful memories. Every Aurelle candle is
                thoughtfully designed to bring warmth, comfort and a little magic into your everyday life.
              </p>
            </div>
          </div>

          {/* Image composition */}
          <div className="mt-14 grid gap-4 sm:mt-16 sm:grid-cols-12 sm:gap-5 lg:gap-7">
            <Reveal y={36} className="sm:col-span-8">
              <div className="group relative aspect-[16/10] overflow-hidden rounded-[2px] bg-cream">
                <img
                  src="/images/story-room.webp"
                  alt="A calm living room at dusk with clustered pillar candles glowing on a stone table"
                  width={1400}
                  height={900}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/55 via-transparent to-transparent" />
                <p className="absolute bottom-5 left-5 right-5 font-serif text-[1.3rem] italic leading-snug text-ivory sm:bottom-7 sm:left-7 sm:text-[1.6rem]">
                  “A lit candle changes the whole room — and the whole evening with it.”
                </p>
              </div>
            </Reveal>
            <Reveal y={36} delay={0.12} className="sm:col-span-4">
              <div className="grid h-full grid-cols-2 gap-4 sm:grid-cols-1 sm:gap-5 lg:gap-7">
                <div className="group relative aspect-[4/5] overflow-hidden rounded-[2px] bg-cream sm:aspect-[4/4.2]">
                  <img
                    src="/images/story-fragrance.webp"
                    alt="An amber glass dropper bottle casting long soft shadows across a warm cream wall"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-[1500ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                  />
                </div>
                <div className="group relative aspect-[4/5] overflow-hidden rounded-[2px] bg-cream sm:aspect-[4/4.2]">
                  <img
                    src="/images/story-craft.webp"
                    alt="An artisan lighting a hand-dipped candle on a linen-covered table"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-[1500ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Narrative */}
      <section className="bg-[#f3ece2] py-20 sm:py-24 lg:py-28">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="eyebrow text-brown">
                  <span className="h-px w-7 bg-gold" aria-hidden="true" />
                  How It Began
                </p>
                <h2 className="mt-5 font-serif text-[2.4rem] font-medium leading-[1.02] tracking-[-0.015em] text-ink sm:text-[3rem]">
                  It started with a <em className="font-light italic text-brown">weekend ritual.</em>
                </h2>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <Reveal delay={0.08}>
                <p className="font-serif text-[1.5rem] font-light leading-[1.5] text-ink sm:text-[1.75rem]">
                  In 2019, our founder began melting wax on a kitchen stove on Sunday evenings — not to start a
                  business, but to make the house feel like home.
                </p>
              </Reveal>
              <Reveal delay={0.14}>
                <div className="mt-7 grid gap-6 text-[14.5px] font-light leading-[1.9] text-muted sm:grid-cols-2">
                  <p>
                    Friends asked for a candle. Then their friends did. Before long, the kitchen table was covered
                    in amber jars, wicks and handwritten labels, and the weekend ritual had quietly become a
                    calling. We called it Aurelle — a name chosen to feel like a warm room you never want to
                    leave.
                  </p>
                  <p>
                    Today we pour in a small studio in Mumbai, still in batches of eighty, still by hand. We
                    haven’t changed what matters: real soy wax, fine fragrances, vessels worth keeping and a
                    little patience in every step. Some things are simply better done the slow way.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal delay={0.1}>
            <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-espresso/10 pt-10 lg:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dd className="font-serif text-[2.6rem] font-medium leading-none tracking-[-0.02em] text-ink sm:text-[3.2rem]">
                    {stat.value === '100%' ? (
                      <>
                        100<span className="text-gold">%</span>
                      </>
                    ) : stat.value === '0' ? (
                      <>
                        0<span className="text-gold">.</span>
                      </>
                    ) : (
                      stat.value
                    )}
                  </dd>
                  <dt className="mt-3 max-w-[13rem] text-[10.5px] font-medium uppercase leading-relaxed tracking-[0.18em] text-muted">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 sm:py-24 lg:py-32">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="eyebrow text-brown">
                  <span className="h-px w-7 bg-gold" aria-hidden="true" />
                  The Process
                </p>
                <h2 className="mt-5 font-serif text-[2.4rem] font-medium leading-[1.02] tracking-[-0.015em] text-ink sm:text-[3rem]">
                  Made slowly, <em className="font-light italic text-brown">on purpose.</em>
                </h2>
                <p className="mt-5 max-w-sm text-sm font-light leading-[1.9] text-muted">
                  From raw wax to the final wax seal, every Aurelle candle passes through four pairs of hands —
                  and none of them are in a hurry.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="group relative mt-8 hidden overflow-hidden rounded-[2px] bg-cream lg:block">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src="/images/journal-ritual.webp"
                      alt="A bedside scene with two glowing candles, a cup of tea and a pinecone on soft linen"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                    />
                  </div>
                  <p className="absolute bottom-6 left-6 right-6 font-serif text-[1.4rem] italic leading-snug text-ivory drop-shadow-[0_2px_12px_rgba(30,20,14,0.6)]">
                    Every candle is tested at home before it is shared with yours.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <ol className="divide-y divide-espresso/[0.09] border-t border-espresso/[0.09]">
                {steps.map((step, index) => (
                  <Reveal key={step.number} delay={index * 0.07}>
                    <li className="group grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 py-8 sm:grid-cols-[auto_1fr_auto] sm:gap-x-8">
                      <span className="font-serif text-[1.1rem] italic text-gold sm:pt-1.5">{step.number}</span>
                      <div>
                        <h3 className="font-serif text-[1.8rem] leading-[1.1] text-ink transition-colors duration-400 group-hover:text-brown sm:text-[2.1rem]">
                          {step.title}
                        </h3>
                        <p className="mt-2.5 max-w-xl text-[14px] font-light leading-[1.85] text-muted">{step.copy}</p>
                      </div>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="hidden size-5 self-start text-muted/40 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold sm:mt-2 sm:block"
                        strokeWidth={1.3}
                      />
                    </li>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Ingredients */}
      <section className="grain relative overflow-hidden bg-espresso py-20 text-ivory sm:py-24 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-0 h-[460px] w-[460px] rounded-full opacity-60"
          style={{ background: 'radial-gradient(circle, rgba(184,154,104,0.2) 0%, transparent 68%)' }}
        />
        <div className="shell relative">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Reveal>
                <p className="eyebrow text-goldlight">
                  <span className="h-px w-7 bg-goldlight/60" aria-hidden="true" />
                  Honest Ingredients
                </p>
                <h2 className="mt-5 font-serif text-[2.4rem] font-medium leading-[1.02] tracking-[-0.015em] text-ivory sm:text-[3.1rem]">
                  Only what we’d burn <em className="font-light italic text-goldlight">in our own home.</em>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.1} className="lg:col-span-4">
              <p className="max-w-sm text-sm font-light leading-[1.9] text-ivory/55">
                Four simple commitments sit at the heart of every candle we make. No fillers, no mystery
                ingredients — just things we can stand behind.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {ingredients.map((ingredient, index) => {
              const Icon = ingredient.icon;
              return (
                <Reveal key={ingredient.title} delay={index * 0.08}>
                  <article className="group h-full border-t border-ivory/15 pt-7">
                    <span className="inline-flex size-12 items-center justify-center rounded-full border border-ivory/15 text-goldlight transition-all duration-500 group-hover:border-goldlight group-hover:bg-goldlight group-hover:text-espresso">
                      <Icon className="size-5" strokeWidth={1.3} aria-hidden="true" />
                    </span>
                    <h3 className="mt-6 font-serif text-[1.6rem] leading-[1.15] text-ivory">{ingredient.title}</h3>
                    <p className="mt-3 text-[13px] font-light leading-[1.85] text-ivory/55">{ingredient.copy}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quote + CTA */}
      <section className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
        <div className="shell">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <span className="font-serif text-[3rem] leading-none text-gold" aria-hidden="true">
                “
              </span>
              <blockquote className="mt-2 font-serif text-[2rem] font-light italic leading-[1.3] text-ink sm:text-[2.7rem]">
                We don’t make candles to fill a room. We make them to make a room feel like yours.
              </blockquote>
              <p className="mt-6 font-sans text-[10.5px] font-medium uppercase tracking-[0.24em] text-muted">
                The Aurelle Studio · Mumbai
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-10 flex flex-wrap justify-center gap-3.5">
                <Button to="/shop" arrow magnetic>
                  Explore the Collection
                </Button>
                <Button to="/journal" variant="outline" arrow magnetic>
                  Read the Journal
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
