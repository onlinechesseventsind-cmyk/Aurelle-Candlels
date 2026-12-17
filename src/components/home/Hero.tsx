import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { getDefaultSize, getProductBySlug } from '../../data/products';
import { formatINR } from '../../lib/utils';
import { Button } from '../ui/Button';
import { EASE_LUX } from '../ui/Reveal';

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const featured = getProductBySlug('golden-amber');
  const featuredPrice = featured ? getDefaultSize(featured).price : 999;

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-espresso text-ivory">
      {/* Cinematic backdrop with a very slow settle-in zoom */}
      <motion.img
        src="/images/hero.webp"
        alt="A lit candle in a glass jar tied with jute, eucalyptus and dried orange resting on soft linen"
        fetchPriority="high"
        decoding="async"
        width={2200}
        height={1300}
        initial={shouldReduceMotion ? false : { scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.8, ease: EASE_LUX }}
        className="absolute inset-0 h-full w-full object-cover object-[62%_center] will-change-transform sm:object-center"
      />

      {/* Warm editorial scrims */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(33,22,16,0.93)_0%,rgba(33,22,16,0.8)_26%,rgba(33,22,16,0.45)_52%,rgba(33,22,16,0.08)_78%,rgba(33,22,16,0.28)_100%)] max-lg:hidden"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(33,22,16,0.62)_0%,rgba(33,22,16,0.5)_38%,rgba(33,22,16,0.72)_100%)] lg:hidden"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-espresso/55 to-transparent"
      />

      {/* Soft decorative glints */}
      {!shouldReduceMotion && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-[46%] top-[20%] hidden animate-float-slow text-sm text-goldlight/70 lg:block"
          >
            ✦
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-[9%] top-[26%] hidden animate-float-slow text-[10px] text-goldlight/50 [animation-delay:2.5s] lg:block"
          >
            ✦
          </span>
        </>
      )}

      <div className="shell relative z-10 flex flex-1 flex-col justify-center pb-32 pt-36 sm:pt-40 lg:pb-36 lg:pt-44">
        <div className="max-w-[660px]">
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE_LUX, delay: 0.2 }}
            className="eyebrow text-goldlight"
          >
            <span className="h-px w-8 bg-goldlight/70" aria-hidden="true" />
            Hand-poured in small batches · Est. 2019
          </motion.p>

          <h1 className="mt-6 font-serif text-[2.6rem] font-medium leading-[0.97] tracking-[-0.02em] text-ivory min-[400px]:text-[3.05rem] sm:text-[4.3rem] lg:text-[4.9rem] xl:text-[5.5rem]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={shouldReduceMotion ? false : { y: '112%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1.1, ease: EASE_LUX, delay: 0.3 }}
              >
                Create Moments
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                className="block"
                initial={shouldReduceMotion ? false : { y: '112%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1.1, ease: EASE_LUX, delay: 0.44 }}
              >
                Worth <em className="font-light italic text-goldlight">Remembering.</em>
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE_LUX, delay: 0.68 }}
            className="mt-6 max-w-[31rem] text-[14.5px] font-light leading-[1.85] text-ivory/80 sm:text-[15.5px]"
          >
            Discover thoughtfully crafted candles that bring warmth, beauty and tranquility into every corner of
            your home.
          </motion.p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE_LUX, delay: 0.84 }}
            >
              <Button to="/shop" variant="light" size="lg" arrow magnetic>
                Explore Collection
              </Button>
            </motion.div>
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE_LUX, delay: 0.96 }}
            >
              <Button to="/our-story" variant="outline-light" size="lg" arrow magnetic>
                Discover Our Story
              </Button>
            </motion.div>
          </div>

          <motion.ul
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: EASE_LUX, delay: 1.2 }}
            className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-[9.5px] font-medium uppercase tracking-[0.2em] text-ivory/55 sm:mt-12 sm:gap-x-7"
          >
            <li className="flex items-center gap-2.5">
              <span className="size-1 rounded-full bg-goldlight" aria-hidden="true" />
              100% Natural Soy Wax
            </li>
            <li className="flex items-center gap-2.5">
              <span className="size-1 rounded-full bg-goldlight" aria-hidden="true" />
              45+ Hour Clean Burn
            </li>
            <li className="flex items-center gap-2.5">
              <span className="size-1 rounded-full bg-goldlight" aria-hidden="true" />
              Hand-poured in India
            </li>
          </motion.ul>
        </div>
      </div>

      {/* Floating "now lighting" product card */}
      {featured && (
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, x: 28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: EASE_LUX, delay: 1.15 }}
          className="absolute bottom-[11%] right-[clamp(1.25rem,4.6vw,4.5rem)] z-10 hidden xl:block"
        >
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [0, -7, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Link
              to={`/product/${featured.slug}`}
              className="group flex w-[292px] items-center gap-4 rounded-[2px] border border-ivory/15 bg-espresso/45 p-3 pr-5 backdrop-blur-md transition-colors duration-500 hover:border-goldlight/45 hover:bg-espresso/60"
              aria-label={`Now lighting: ${featured.name}`}
            >
              <span className="block h-[74px] w-[60px] shrink-0 overflow-hidden rounded-[2px]">
                <img
                  src={featured.images[0].src}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-sans text-[8.5px] font-medium uppercase tracking-[0.22em] text-goldlight">
                  Now Lighting
                </span>
                <span className="mt-1 block font-serif text-[1.3rem] leading-tight text-ivory">
                  {featured.name}
                </span>
                <span className="mt-1 flex items-center gap-2 text-[10.5px] font-light text-ivory/60">
                  From {formatINR(featuredPrice)}
                  <span className="h-2.5 w-px bg-ivory/25" aria-hidden="true" />
                  <span className="inline-flex items-center gap-0.5 text-ivory/85">
                    Shop
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-3 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={1.5}
                    />
                  </span>
                </span>
              </span>
            </Link>
          </motion.div>
        </motion.div>
      )}

      {/* Elegant scroll cue */}
      <motion.a
        href="#collections"
        aria-label="Scroll to explore our collections"
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.45 }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 text-ivory/60 transition-colors duration-300 hover:text-ivory sm:flex"
      >
        <span className="font-sans text-[8.5px] font-medium uppercase tracking-[0.28em]">Scroll to Discover</span>
        <span className="relative block h-10 w-px overflow-hidden bg-ivory/20" aria-hidden="true">
          <span className="absolute inset-0 block animate-scroll-line bg-goldlight" />
        </span>
      </motion.a>

      {/* Vertical editorial caption */}
      <span
        aria-hidden="true"
        className="absolute right-7 top-1/2 z-10 hidden -translate-y-1/2 items-center gap-4 text-[8.5px] font-medium uppercase tracking-[0.32em] text-ivory/40 [writing-mode:vertical-rl] xl:flex"
      >
        Aurelle Candles
        <span className="h-10 w-px bg-ivory/25" />
        Est. 2019
      </span>
    </section>
  );
}
