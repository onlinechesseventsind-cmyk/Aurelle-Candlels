import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Collection } from '../../data/collections';
import { cn } from '../../lib/utils';

interface CollectionCardProps {
  collection: Collection;
  className?: string;
  aspectClassName?: string;
  size?: 'default' | 'tall';
}

/** Editorial image card with an elegant overlay, slow zoom and text reveal. */
export function CollectionCard({
  collection,
  className,
  aspectClassName = 'aspect-[4/5]',
  size = 'default',
}: CollectionCardProps) {
  return (
    <Link
      to={`/shop?collection=${collection.id}`}
      aria-label={`Explore the ${collection.name} collection`}
      className={cn(
        'group/collection relative block overflow-hidden rounded-[2px] bg-cream focus-visible:outline-offset-4',
        aspectClassName,
        className,
      )}
    >
      <img
        src={collection.image}
        alt={collection.imageAlt}
        loading="lazy"
        decoding="async"
        width={960}
        height={1180}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1500ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/collection:scale-[1.06]"
      />

      {/* Layered overlay keeps the typography legible without flattening the image */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/30 to-espresso/5 transition-opacity duration-700 group-hover/collection:from-espresso/95"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-espresso/0 transition-colors duration-700 group-hover/collection:bg-espresso/10"
      />

      <div className="absolute inset-0 flex flex-col justify-between p-5 text-ivory sm:p-7 lg:p-8">
        <div className="flex items-start justify-between">
          <span className="font-serif text-[0.95rem] italic tracking-wide text-ivory/80">
            N° {collection.index}
          </span>
          <span
            aria-hidden="true"
            className="flex size-10 translate-y-1 items-center justify-center rounded-full border border-ivory/35 bg-espresso/10 text-ivory opacity-0 backdrop-blur-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/collection:translate-y-0 group-hover/collection:border-ivory group-hover/collection:bg-ivory group-hover/collection:text-espresso group-hover/collection:opacity-100"
          >
            <ArrowUpRight className="size-4" strokeWidth={1.5} />
          </span>
        </div>

        <div>
          <p className="font-sans text-[9.5px] font-medium uppercase tracking-[0.24em] text-goldlight">
            {collection.tagline}
          </p>
          <h3
            className={cn(
              'mt-2.5 max-w-[13ch] font-serif font-medium leading-[1.02] tracking-[-0.01em]',
              size === 'tall' ? 'text-[2.1rem] sm:text-[2.6rem]' : 'text-[1.85rem] sm:text-[2.2rem] lg:text-[2.45rem]',
            )}
          >
            {collection.name}
          </h3>
          <p className="mt-3 max-w-[38ch] text-[12.5px] font-light leading-relaxed text-ivory/78 sm:text-[13px]">
            {collection.description}
          </p>
          <span className="mt-5 inline-flex items-center gap-2.5 font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-ivory">
            <span className="relative">
              Explore Collection
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-goldlight transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/collection:origin-left group-hover/collection:scale-x-100"
              />
            </span>
            <span className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/collection:translate-x-1">
              →
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}
