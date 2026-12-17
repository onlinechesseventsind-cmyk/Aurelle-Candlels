import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Button } from '../ui/Button';
import { EASE_LUX } from '../ui/Reveal';

export function LifestyleBanner() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const rawY = useTransform(scrollYProgress, [0, 1], ['-6.5%', '6.5%']);
  const y = useSpring(rawY, { stiffness: 90, damping: 24, mass: 0.45 });

  const lines = [
    { text: 'Slow Down.', italic: false },
    { text: 'Light Up.', italic: false },
    { text: 'Feel at Home.', italic: true },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex h-[76svh] min-h-[560px] max-h-[820px] items-center justify-center overflow-hidden bg-espresso text-ivory"
      aria-labelledby="lifestyle-heading"
    >
      {/* Parallax image layer */}
      <motion.div
        aria-hidden="true"
        style={shouldReduceMotion ? undefined : { y }}
        className="absolute inset-x-0 -top-[8%] h-[116%] w-full will-change-transform"
      >
        <img
          src="/images/lifestyle.webp"
          alt=""
          loading="lazy"
          decoding="async"
          width={2200}
          height={1240}
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Cinematic colour wash */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(30,20,14,0.72)_0%,rgba(30,20,14,0.48)_55%,rgba(30,20,14,0.66)_100%)]"
      />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-espresso/50 to-transparent" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-espresso/55 to-transparent" />

      <div className="shell relative z-10 flex flex-col items-center text-center">
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: EASE_LUX }}
          className="eyebrow justify-center text-goldlight"
        >
          <span className="h-px w-7 bg-goldlight/60" aria-hidden="true" />
          An Invitation
          <span className="h-px w-7 bg-goldlight/60" aria-hidden="true" />
        </motion.p>

        <h2
          id="lifestyle-heading"
          className="mt-6 max-w-4xl font-serif text-[2.6rem] font-medium leading-[1.02] tracking-[-0.015em] text-ivory min-[420px]:text-[3.1rem] sm:text-[4.1rem] lg:text-[5rem]"
        >
          {lines.map((line, index) => (
            <span key={line.text} className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={shouldReduceMotion ? false : { y: '112%' }}
                whileInView={{ y: '0%' }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1, ease: EASE_LUX, delay: 0.12 + index * 0.13 }}
              >
                {line.italic ? <em className="font-light italic text-goldlight">{line.text}</em> : line.text}
              </motion.span>
            </span>
          ))}
        </h2>

        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.85, ease: EASE_LUX, delay: 0.55 }}
          className="mt-5 max-w-lg text-[14.5px] font-light leading-[1.8] text-ivory/78 sm:text-[15.5px]"
        >
          Transform ordinary evenings into extraordinary experiences.
        </motion.p>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.85, ease: EASE_LUX, delay: 0.7 }}
          className="mt-9"
        >
          <Button to="/shop" variant="light" size="lg" arrow magnetic>
            Shop the Experience
          </Button>
        </motion.div>
      </div>

      {/* Small corner captions add editorial character without clutter */}
      <span
        aria-hidden="true"
        className="absolute bottom-7 left-6 z-10 hidden font-serif text-[0.95rem] italic text-ivory/50 sm:block lg:left-12"
      >
        Evening, at home.
      </span>
      <span
        aria-hidden="true"
        className="absolute bottom-7 right-6 z-10 hidden items-center gap-2 font-sans text-[9px] font-medium uppercase tracking-[0.24em] text-ivory/45 sm:flex lg:right-12"
      >
        The Aurelle Ritual
        <span className="h-px w-6 bg-ivory/30" />
        N° 03
      </span>
    </section>
  );
}
