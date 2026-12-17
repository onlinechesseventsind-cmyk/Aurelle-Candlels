const phrases = [
  'Hand-poured in small batches',
  '100% natural soy wax',
  'Phthalate-free fragrances',
  'Clean-burning cotton wicks',
  'Thoughtfully made in India',
  'Gift-ready packaging',
];

export function Marquee() {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-espresso/[0.07] bg-cream py-4 text-espresso sm:py-5"
    >
      <div className="marquee-track flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[0, 1].map((group) => (
          <div key={group} className="flex shrink-0 items-center">
            {phrases.map((phrase, index) => (
              <span key={`${group}-${phrase}`} className="flex shrink-0 items-center">
                <span className="whitespace-nowrap px-6 font-serif text-[1.35rem] font-normal tracking-[0.01em] text-ink/85 sm:px-8 sm:text-[1.55rem]">
                  {index % 2 === 1 ? <em className="font-light">{phrase}</em> : phrase}
                </span>
                <span className="text-[9px] text-gold">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
