import { Star } from 'lucide-react';
import { cn } from '../../lib/utils';

interface StarRatingProps {
  rating: number;
  size?: number;
  className?: string;
  showValue?: boolean;
  valueClassName?: string;
}

export function StarRating({ rating, size = 13, className, showValue = false, valueClassName }: StarRatingProps) {
  const rounded = Math.round(rating);
  return (
    <span className={cn('inline-flex items-center gap-1.5', className)}>
      <span
        className="inline-flex items-center gap-[2px] text-gold"
        role="img"
        aria-label={`Rated ${rating.toFixed(1)} out of 5`}
      >
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            aria-hidden="true"
            style={{ width: size, height: size }}
            strokeWidth={1.4}
            className={index < rounded ? 'fill-current' : 'fill-transparent opacity-40'}
          />
        ))}
      </span>
      {showValue && (
        <span className={cn('text-[11px] font-medium tracking-[0.04em] text-muted', valueClassName)}>
          {rating.toFixed(1)}
        </span>
      )}
    </span>
  );
}
