import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { collections } from '../../data/collections';
import { CollectionCard } from '../product/CollectionCard';
import { Reveal } from '../ui/Reveal';

export function CollectionsShowcase() {
  const signature = collections.find((collection) => collection.id === 'signature')!;
  const floral = collections.find((collection) => collection.id === 'floral')!;
  const minimalist = collections.find((collection) => collection.id === 'minimalist')!;
  const gift = collections.find((collection) => collection.id === 'gift')!;

  return (
    <section id="collections" className="scroll-mt-20 bg-ivory py-20 sm:py-28 lg:py-32">
      <div className="shell">
        <div className="mb-12 flex flex-col gap-7 lg:mb-16 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div className="max-w-2xl">
            <Reveal>
              <p className="eyebrow text-brown">
                <span className="h-px w-7 bg-gold" aria-hidden="true" />
                Curated for Every Mood
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-5 font-serif text-[2.5rem] font-medium leading-[1.02] tracking-[-0.015em] text-ink sm:text-[3.2rem] lg:text-[3.8rem]">
                Find Your Perfect
                <br />
                <em className="font-light italic text-brown">Atmosphere</em>
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.16} className="max-w-sm lg:pb-1.5">
            <p className="text-sm font-light leading-[1.85] text-muted">
              Four distinct worlds of scent and form — each one hand-poured in small batches to turn an ordinary
              room into a place you never want to leave.
            </p>
            <Link
              to="/collections"
              className="group mt-5 inline-flex items-center gap-2.5 font-sans text-[10.5px] font-medium uppercase tracking-[0.2em] text-ink transition-colors duration-300 hover:text-brown"
            >
              <span className="relative">
                View All Collections
                <span className="absolute -bottom-1 left-0 h-px w-full bg-gold transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" />
              </span>
              <ArrowRight
                aria-hidden="true"
                className="size-3.5 transition-transform duration-500 group-hover:translate-x-1"
                strokeWidth={1.6}
              />
            </Link>
          </Reveal>
        </div>

        {/* Asymmetrical editorial layout: staggered columns, mixed aspect ratios */}
        <div className="grid items-start gap-5 sm:gap-6 lg:grid-cols-12 lg:gap-7">
          <div className="grid gap-5 sm:gap-6 lg:col-span-7 lg:gap-7">
            <Reveal>
              <CollectionCard
                collection={signature}
                aspectClassName="aspect-[4/5] sm:aspect-[16/12] lg:aspect-[16/11.5]"
                size="tall"
              />
            </Reveal>
            <Reveal delay={0.08} className="lg:ml-12 xl:ml-16">
              <CollectionCard
                collection={gift}
                aspectClassName="aspect-[4/5] sm:aspect-[16/11] lg:aspect-[16/10.5]"
              />
            </Reveal>
          </div>

          <div className="grid gap-5 sm:gap-6 lg:col-span-5 lg:mt-20 lg:gap-7">
            <Reveal delay={0.12}>
              <CollectionCard collection={floral} aspectClassName="aspect-[4/5] sm:aspect-[4/3.6] lg:aspect-[4/4.9]" />
            </Reveal>
            <Reveal delay={0.18}>
              <CollectionCard
                collection={minimalist}
                aspectClassName="aspect-[4/5] sm:aspect-[4/3.6] lg:aspect-[4/4.9]"
              />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
