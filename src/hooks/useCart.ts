import { useMemo } from 'react';
import { getDefaultSize, getProductById, type Product, type ProductSize } from '../data/products';
import { COD_HANDLING_FEE, FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING_FEE } from '../lib/utils';
import { useShopStore, type CartItem } from '../store/shopStore';

export interface DetailedCartItem extends CartItem {
  product: Product;
  size: ProductSize;
  lineTotal: number;
}

export function useCartDetails() {
  const cart = useShopStore((state) => state.cart);

  return useMemo(() => {
    const items: DetailedCartItem[] = [];
    for (const item of cart) {
      const product = getProductById(item.productId);
      if (!product) continue;
      const size = product.sizes.find((entry) => entry.id === item.sizeId) ?? getDefaultSize(product);
      items.push({ ...item, product, size, lineTotal: size.price * item.quantity });
    }
    const count = items.reduce((total, item) => total + item.quantity, 0);
    const subtotal = items.reduce((total, item) => total + item.lineTotal, 0);
    const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
    const amountForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
    return {
      items,
      count,
      subtotal,
      shipping,
      codFee: COD_HANDLING_FEE,
      amountForFreeShipping,
      freeShippingProgress: Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)),
    };
  }, [cart]);
}
