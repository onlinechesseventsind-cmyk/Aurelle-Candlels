import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { getProductById } from '../data/products';

export interface CartItem {
  key: string;
  productId: string;
  sizeId: string;
  quantity: number;
}

export interface OrderItem {
  productId: string;
  name: string;
  sizeLabel: string;
  sizeWeight: string;
  image: string;
  price: number;
  quantity: number;
}

export interface OrderCustomer {
  name: string;
  email: string;
  phone: string;
  address: string;
  landmark?: string;
  city: string;
  state: string;
  pincode: string;
}

export type PaymentMethod = 'cod' | 'razorpay';
export type PaymentStatus = 'pending' | 'paid';
export type OrderStatus = 'Confirmed' | 'Preparing' | 'Shipped' | 'Delivered' | 'Cancelled';

export interface Order {
  id: string;
  createdAt: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  codFee: number;
  total: number;
  promoCode?: string;
  customer: OrderCustomer;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  paymentId?: string;
  status: OrderStatus;
  giftNote?: string;
}

export interface User {
  name: string;
  email: string;
}

interface ShopState {
  cart: CartItem[];
  wishlist: string[];
  orders: Order[];
  user: User | null;
  subscribers: string[];
  addToCart: (productId: string, sizeId: string, quantity?: number) => void;
  removeFromCart: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => boolean;
  addOrder: (order: Order) => void;
  setUser: (user: User) => void;
  signOut: () => void;
  subscribe: (email: string) => boolean;
}

const MAX_QUANTITY = 10;

export const useShopStore = create<ShopState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      orders: [],
      user: null,
      subscribers: [],

      addToCart: (productId, sizeId, quantity = 1) => {
        const product = getProductById(productId);
        const size = product?.sizes.find((entry) => entry.id === sizeId);
        if (!product || !size) return;
        const key = `${productId}__${sizeId}`;
        set((state) => {
          const existing = state.cart.find((item) => item.key === key);
          if (existing) {
            return {
              cart: state.cart.map((item) =>
                item.key === key
                  ? { ...item, quantity: Math.min(MAX_QUANTITY, item.quantity + quantity) }
                  : item,
              ),
            };
          }
          return {
            cart: [...state.cart, { key, productId, sizeId, quantity: Math.min(MAX_QUANTITY, quantity) }],
          };
        });
      },

      removeFromCart: (key) => set((state) => ({ cart: state.cart.filter((item) => item.key !== key) })),

      updateQuantity: (key, quantity) =>
        set((state) => ({
          cart: state.cart.map((item) =>
            item.key === key
              ? { ...item, quantity: Math.max(1, Math.min(MAX_QUANTITY, Math.floor(quantity) || 1)) }
              : item,
          ),
        })),

      clearCart: () => set({ cart: [] }),

      toggleWishlist: (productId) => {
        const exists = get().wishlist.includes(productId);
        set((state) => ({
          wishlist: exists
            ? state.wishlist.filter((id) => id !== productId)
            : [...state.wishlist, productId],
        }));
        return !exists;
      },

      addOrder: (order) => set((state) => ({ orders: [order, ...state.orders] })),

      setUser: (user) => set({ user: { name: user.name.trim(), email: user.email.trim().toLowerCase() } }),

      signOut: () => set({ user: null }),

      subscribe: (email) => {
        const normalized = email.trim().toLowerCase();
        if (get().subscribers.includes(normalized)) return false;
        set((state) => ({ subscribers: [...state.subscribers, normalized] }));
        return true;
      },
    }),
    {
      name: 'aurelle-shop-v1',
      version: 1,
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        orders: state.orders,
        user: state.user,
        subscribers: state.subscribers,
      }),
    },
  ),
);
