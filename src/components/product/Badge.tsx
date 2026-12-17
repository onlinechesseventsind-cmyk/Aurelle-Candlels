import { cn } from '../../lib/utils';
import type { ProductBadge as ProductBadgeType } from '../../data/products';

const badgeStyles: Record<ProductBadgeType, string> = {
  Bestseller: 'bg-espresso text-ivory',
  'New Arrival': 'bg-ivory/95 text-espresso',
  'Limited Edition': 'bg-gold text-espresso',
  'Gift Ready': 'bg-ivory/95 text-brown',
};

export function ProductBadge({ badge, className }: { badge: ProductBadgeType; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-[2px] px-2.5 py-1.5 font-sans text-[9px] font-medium uppercase leading-none tracking-[0.18em] shadow-[0_4px_14px_-8px_rgba(53,39,31,0.45)] backdrop-blur-sm',
        badgeStyles[badge],
        className,
      )}
    >
      {badge}
    </span>
  );
}
