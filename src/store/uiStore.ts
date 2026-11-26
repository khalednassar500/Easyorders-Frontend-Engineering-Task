import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';

export interface Toast {
  id: number;
  message: string;
  tone: 'success' | 'error';
}

interface UiState {
  cartOpen: boolean;
  toast: Toast | null;
  wishlisted: boolean;
  openCart: () => void;
  closeCart: () => void;
  showToast: (message: string, tone?: Toast['tone']) => void;
  dismissToast: () => void;
  toggleWishlist: () => void;
}

let toastId = 0;

export const useUiStore = create<UiState>()(
  immer((set) => ({
    cartOpen: false,
    toast: null,
    wishlisted: false,
    openCart: () =>
      set((state) => {
        state.cartOpen = true;
      }),
    closeCart: () =>
      set((state) => {
        state.cartOpen = false;
      }),
    showToast: (message, tone = 'success') =>
      set((state) => {
        state.toast = { id: ++toastId, message, tone };
      }),
    dismissToast: () =>
      set((state) => {
        state.toast = null;
      }),
    toggleWishlist: () =>
      set((state) => {
        state.wishlisted = !state.wishlisted;
      }),
  })),
);
