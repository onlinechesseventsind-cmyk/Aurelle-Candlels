import { getBestsellers } from '../../data/products';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import { ProductCard } from '../product/ProductCard';

export function Bestsellers() {
  const bestsellers = getBestsellers(4);

  return (
    <section className="bg-[#f3ece2] py-20 sm:py-28 lg:py-32">
      <div className="shell">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="eyebrow justify-center text-brown">
              <span className="h-px w-7 bg-gold" aria-hidden="true" />
              The Most Loved
              <span className="h-px w-7 bg-gold" aria-hidden="true" />
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 font-serif text-[2.5rem] font-medium leading-[1.02] tracking-[-0.015em] text-ink sm:text-[3.2rem] lg:text-[3.8rem]">
              Customer <em className="font-light italic text-brown">Favorites</em>
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mx-auto mt-4 max-w-md text-sm font-light leading-[1.85] text-muted sm:text-[15px]">
              Discover the candles everyone is falling in love with.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-3.5 gap-y-10 sm:mt-16 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-7">
          {bestsellers.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        <Reveal delay={0.1} className="mt-14 flex justify-center sm:mt-16">
          <Button to="/shop" variant="outline" arrow magnetic>
            View All Products
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
