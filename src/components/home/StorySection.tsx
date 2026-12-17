import { motion, useReducedMotion } from 'framer-motion';
import { Button } from '../ui/Button';
import { EASE_LUX, Reveal } from '../ui/Reveal';

function CraftSeal() {
  return (
    <div className="pointer-events-none absolute -left-3 top-6 z-20 hidden size-[104px] items-center justify-center rounded-full border border-gold/30 bg-ivory/95 shadow-card backdrop-blur-sm sm:flex lg:-left-6 lg:top-10 lg:size-[118px]">
      <svg viewBox="0 0 120 120" className="size-full" aria-hidden="true">
        <defs>
          <path id="craft-seal-path" d="M 60,60 m -43,0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0" />
        </defs>
        <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeOpacity="0.16" className="text-brown" />
        <text className="fill-brown font-sans text-[7.6px] font-medium uppercase" style={{ letterSpacing: '1.55px' }}>
          <textPath href="#craft-seal-path" startOffset="0">
            Hand-poured · Small batch · Est. 2019 ·
          </textPath>
        </text>
        <g transform="translate(60 60)" className="text-gold">
          <path
            d="M0 -17c4.6 6 8.4 10.5 8.4 16.8C8.4 6 4.8 9.8 0 9.8s-8.4-3.8-8.4-10C-8.4 -6.5 -4.6 -11 0 -17Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M0 -4.8c1.9 2.6 3.3 4.4 3.3 6.8 0 2.4-1.5 4.1-3.3 4.1s-3.3-1.7-3.3-4.1c0-2.4 1.4-4.2 3.3-6.8Z"
            fill="currentColor"
          />
          <path d="M-8 16.5h16" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}

export function StorySection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-ivory py-20 sm:py-28 lg:py-32">
      <div className="shell">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10 xl:gap-16">
          {/* Photography composition */}
          <div className="relative mb-6 lg:col-span-6 lg:mb-0">
            <Reveal y={40} duration={1}>
              <div className="relative ml-auto w-[84%] sm:w-[80%]">
                <div
                  aria-hidden="true"
                  className="absolute -left-4 -top-4 h-full w-full rounded-b-[2px] rounded-t-[999px] border border-gold/40 sm:-left-6 sm:-top-6"
                />
                <div className="relative aspect-[4/5] overflow-hidden rounded-b-[2px] rounded-t-[999px] bg-cream shadow-[0_30px_60px_-40px_rgba(53,39,31,0.35)]">
                  <motion.img
                    src="/images/story-room.webp"
                    alt="A calm living room at dusk with clustered pillar candles glowing on a stone table"
                    loading="lazy"
                    decoding="async"
                    width={1000}
                    height={1200}
                    initial={shouldReduceMotion ? false : { scale: 1.1 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 1.6, ease: EASE_LUX }}
                    className="h-full w-full object-cover object-[50%_62%]"
                  />
                </div>
              </div>
            </Reveal>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, x: 28, y: 16 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, ease: EASE_LUX, delay: 0.28 }}
              className="absolute -bottom-10 right-0 z-10 w-[40%] max-w-[210px] sm:-bottom-8 sm:right-[2%]"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-[2px] border-[5px] border-ivory bg-cream shadow-card sm:border-[7px]">
                <img
                  src="/images/story-fragrance.webp"
                  alt="An amber glass dropper bottle casting long soft shadows across a warm cream wall"
                  loading="lazy"
                  decoding="async"
                  width={560}
                  height={680}
                  className="h-full w-full object-cover"
                />
              </div>
            </motion.div>

            <CraftSeal />
          </div>

          {/* Narrative */}
          <div className="lg:col-span-6 lg:pl-2 xl:pl-8">
            <Reveal>
              <p className="eyebrow text-brown">
                <span className="h-px w-7 bg-gold" aria-hidden="true" />
                Our Story
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-5 font-serif text-[2.5rem] font-medium leading-[1.02] tracking-[-0.015em] text-ink sm:text-[3.2rem] lg:text-[3.55rem] xl:text-[3.9rem]">
                More Than a Candle.
                <br />
                <em className="font-light italic text-brown">A Feeling.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-6 max-w-[34rem] text-[15px] font-light leading-[1.9] text-muted">
                At Aurelle, we believe that the smallest moments can create the most beautiful memories. Every
                candle is thoughtfully designed to bring warmth, comfort and a little magic into your everyday
                life.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-4 max-w-[34rem] text-[14px] font-light leading-[1.9] text-muted/90">
                What began in 2019 as a weekend ritual — melting wax, blending oils, pouring by hand — has grown
                into a small studio of makers who still do things the slow way. No shortcuts, no synthetic
                fillers. Just honest ingredients, considered design and scents made to be remembered.
              </p>
            </Reveal>

            <Reveal delay={0.26}>
              <dl className="mt-9 grid max-w-[34rem] grid-cols-3 gap-5 border-t border-espresso/10 pt-6">
                <div>
                  <dt className="sr-only">Natural soy wax</dt>
                  <dd className="font-serif text-[2rem] leading-none text-ink">100%</dd>
                  <p className="mt-2 text-[10px] font-medium uppercase leading-relaxed tracking-[0.16em] text-muted">
                    Natural Soy Wax
                  </p>
                </div>
                <div>
                  <dt className="sr-only">Hours of glow</dt>
                  <dd className="font-serif text-[2rem] leading-none text-ink">
                    45<span className="text-gold">+</span>
                  </dd>
                  <p className="mt-2 text-[10px] font-medium uppercase leading-relaxed tracking-[0.16em] text-muted">
                    Hours of Glow
                  </p>
                </div>
                <div>
                  <dt className="sr-only">Candles per pour</dt>
                  <dd className="font-serif text-[2rem] leading-none text-ink">
                    80<span className="align-middle text-base text-gold"> / pour</span>
                  </dd>
                  <p className="mt-2 text-[10px] font-medium uppercase leading-relaxed tracking-[0.16em] text-muted">
                    Poured by Hand
                  </p>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={0.32}>
              <div className="mt-9">
                <Button to="/our-story" variant="outline" arrow magnetic>
                  Discover Our Story
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
