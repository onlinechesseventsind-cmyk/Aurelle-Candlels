import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

/** Formats a number as Indian Rupees, e.g. 1199 → "₹1,199". */
export function formatINR(amount: number): string {
  return inrFormatter.format(Math.round(amount)).replace(/\u00A0/g, ' ');
}

export function formatLongDate(date: Date | string): string {
  const value = typeof date === 'string' ? new Date(`${date}T00:00:00`) : date;
  return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }).format(value);
}

export function formatShortDate(date: Date | string): string {
  const value = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }).format(value);
}

export const FREE_SHIPPING_THRESHOLD = 1499;
export const STANDARD_SHIPPING_FEE = 99;
export const COD_HANDLING_FEE = 49;

export interface PromoCode {
  code: string;
  label: string;
  percent: number;
  minOrder: number;
  maxDiscount?: number;
}

export const PROMO_CODES: Record<string, PromoCode> = {
  WARM10: {
    code: 'WARM10',
    label: '10% off orders above ₹999',
    percent: 10,
    minOrder: 999,
  },
  FIRSTLIGHT: {
    code: 'FIRSTLIGHT',
    label: '15% off orders above ₹1,499 (up to ₹400)',
    percent: 15,
    minOrder: 1499,
    maxDiscount: 400,
  },
};

export type PromoResult =
  | { ok: true; promo: PromoCode; discount: number }
  | { ok: false; message: string };

export function applyPromoCode(input: string, subtotal: number): PromoResult {
  const code = input.trim().toUpperCase();
  if (!code) return { ok: false, message: 'Enter a promo code.' };
  const promo = PROMO_CODES[code];
  if (!promo) return { ok: false, message: 'That code isn’t valid. Check the spelling and try again.' };
  if (subtotal < promo.minOrder) {
    return { ok: false, message: `${promo.code} is valid on orders above ${formatINR(promo.minOrder)}.` };
  }
  const raw = Math.round((subtotal * promo.percent) / 100);
  const discount = promo.maxDiscount ? Math.min(raw, promo.maxDiscount) : raw;
  return { ok: true, promo, discount };
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(value.trim());
}

export function isValidIndianPhone(value: string): boolean {
  return /^[6-9]\d{9}$/.test(value.replace(/[\s-]/g, '').replace(/^\+?91/, ''));
}

export function isValidPincode(value: string): boolean {
  return /^[1-9]\d{5}$/.test(value.trim());
}

export function generateOrderId(): string {
  const digits = Math.floor(100000 + Math.random() * 900000);
  return `AUR-${digits}`;
}

export function addWorkingDays(from: Date, days: number): Date {
  const date = new Date(from);
  let added = 0;
  while (added < days) {
    date.setDate(date.getDate() + 1);
    const day = date.getDay();
    if (day !== 0) added += 1;
  }
  return date;
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry',
] as const;
