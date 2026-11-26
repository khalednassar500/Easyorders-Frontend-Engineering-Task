import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  image: string;
  options: Record<string, string>;
  unitPrice: number;
  originalPrice: number | null;
  quantity: number;
  maxQuantity: number;
  currency?: string;
}

export type NewCartItem = Omit<CartItem, 'quantity'>;

export interface CartState {
  items: CartItem[];
  addItem: (item: NewCartItem, quantity?: number) => void;
  removeItem: (key: string) => void;
  setQuantity: (key: string, quantity: number) => void;
  increment: (key: string) => void;
  decrement: (key: string) => void;
  clear: () => void;
}

export const CART_STORAGE_KEY = 'product-page-cart';
const MIN_QTY = 1;

const clamp = (value: number, max: number) => Math.min(Math.max(value, MIN_QTY), max);

export const useCartStore = create<CartState>()(
  persist(
    immer((set) => ({
      items: [],

      addItem: (item, quantity = 1) =>
        set((state) => {
          const existing = state.items.find((line) => line.key === item.key);
          if (existing) {
            existing.unitPrice = item.unitPrice;
            existing.originalPrice = item.originalPrice;
            existing.maxQuantity = item.maxQuantity;
            existing.quantity = clamp(existing.quantity + quantity, item.maxQuantity);
          } else {
            state.items.push({ ...item, quantity: clamp(quantity, item.maxQuantity) });
          }
        }),

      removeItem: (key) =>
        set((state) => {
          state.items = state.items.filter((line) => line.key !== key);
        }),

      setQuantity: (key, quantity) =>
        set((state) => {
          const line = state.items.find((l) => l.key === key);
          if (!line) return;
          if (quantity < MIN_QTY) {
            state.items = state.items.filter((l) => l.key !== key);
            return;
          }
          line.quantity = clamp(quantity, line.maxQuantity);
        }),

      increment: (key) =>
        set((state) => {
          const line = state.items.find((l) => l.key === key);
          if (line) line.quantity = clamp(line.quantity + 1, line.maxQuantity);
        }),

      decrement: (key) =>
        set((state) => {
          const line = state.items.find((l) => l.key === key);
          if (line) line.quantity = clamp(line.quantity - 1, line.maxQuantity);
        }),

      clear: () =>
        set((state) => {
          state.items = [];
        }),
    })),
    {
      name: CART_STORAGE_KEY,
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
    },
  ),
);

export const selectItemCount = (state: Pick<CartState, 'items'>): number =>
  state.items.reduce((sum, line) => sum + line.quantity, 0);

export const selectSubtotal = (state: Pick<CartState, 'items'>): number =>
  state.items.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);

export const selectSavings = (state: Pick<CartState, 'items'>): number =>
  state.items.reduce(
    (sum, line) =>
      line.originalPrice ? sum + (line.originalPrice - line.unitPrice) * line.quantity : sum,
    0,
  );

export const selectQuantityForKey =
  (key: string) =>
  (state: Pick<CartState, 'items'>): number =>
    state.items.find((line) => line.key === key)?.quantity ?? 0;
