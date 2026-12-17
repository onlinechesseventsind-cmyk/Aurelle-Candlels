import { Flame, Gift, HeartHandshake, Leaf } from 'lucide-react';
import { Reveal } from '../ui/Reveal';

const values = [
  {
    number: '01',
    icon: HeartHandshake,
    title: 'Handcrafted with Care',
    description:
      'Every candle is poured, trimmed and finished by hand in our studio — never mass-produced, never rushed.',
  },
  {
    number: '02',
    icon: Flame,
    title: 'Premium Fragrance',
    description:
      'Fine fragrance oils and natural essences, blended for a rich, room-filling scent that lingers gently.',
  },
  {
    number: '03',
    icon: Leaf,
    title: 'Thoughtful Ingredients',
    description:
      '100% natural soy wax, lead-free cotton wicks and phthalate-free scents. Nothing we wouldn’t burn at home.',
  },
  {
    number: '04',
    icon: Gift,
    title: 'Beautiful Gift Packaging',
    description:
      'Keepsake boxes, satin ribbon and a handwritten note on request — so every order arrives ready to give.',
  },
];

export function ValuesSection() {
  return (
    <section className="grain relative overflow-hidden bg-espresso py-20 text-ivory sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 h-[420px] w-[420px] rounded-full opacity-60"
        style={{
          background: 'radial-gradient(circle, rgba(184,154,104,0.16) 0%, transparent 68%)',
        }}
      />
      <div className="shell relative">
        <div className="mb-12 grid gap-7 lg:mb-16 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-8">
            <Reveal>
              <p className="eyebrow text-goldlight">
                <span className="h-px w-7 bg-goldlight/60" aria-hidden="true" />
                The Aurelle Difference
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-5 font-serif text-[2.5rem] font-medium leading-[1.02] tracking-[-0.015em] text-ivory sm:text-[3.2rem] lg:text-[3.7rem]">
                Considered in <em className="font-light italic text-goldlight">every detail.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.16} className="lg:col-span-4 lg:pb-1.5">
            <p className="max-w-sm text-sm font-light leading-[1.85] text-ivory/55">
              From the wax we choose to the ribbon we tie, every decision is made slowly and with intention.
              Four quiet promises, poured into every candle.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <Reveal key={value.number} delay={index * 0.09}>
                <article className="group relative h-full border-t border-ivory/15 pt-7">
                  <span
                    aria-hidden="true"
                    className="absolute -top-px left-0 h-px w-0 bg-goldlight transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full"
                  />
                  <div className="flex items-start justify-between">
                    <span className="inline-flex size-12 items-center justify-center rounded-full border border-ivory/15 text-goldlight transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-goldlight/60 group-hover:bg-goldlight group-hover:text-espresso">
                      <Icon className="size-[21px]" strokeWidth={1.25} aria-hidden="true" />
                    </span>
                    <span className="font-serif text-[0.95rem] italic tracking-wide text-ivory/35">
                      {value.number}
                    </span>
                  </div>
                  <h3 className="mt-7 font-serif text-[1.6rem] leading-[1.15] text-ivory transition-colors duration-500 group-hover:text-goldlight">
                    {value.title}
                  </h3>
                  <p className="mt-3 max-w-[16.5rem] text-[13px] font-light leading-[1.85] text-ivory/55">
                    {value.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
