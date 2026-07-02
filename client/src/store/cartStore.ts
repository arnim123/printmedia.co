// ============================================================
// PrintCraft Platform — Cart Store (Zustand)
// ============================================================

import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';

export interface CartItem {
  id: string;
  productId: string;
  productName: string;
  productSlug: string;
  size: string;
  paper: string;
  paperGsm: number;
  finish: string;
  lamination: string;
  sides: 'single' | 'double';
  quantity: number;
  unitPrice: number;
  designId?: string;
  designName?: string;
  thumbnail: string;
}

interface PromoCode {
  code: string;
  discount: number;
  type: 'percentage' | 'fixed';
}

interface CartState {
  items: CartItem[];
  promoCode: PromoCode | null;
  
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  applyPromoCode: (code: string) => boolean;
  removePromoCode: () => void;
  
  getSubtotal: () => number;
  getTax: () => number;
  getShipping: () => number;
  getDiscount: () => number;
  getTotal: () => number;
  getItemCount: () => number;
}

const VALID_PROMOS: Record<string, PromoCode> = {
  'SAVE10': { code: 'SAVE10', discount: 10, type: 'percentage' },
  'SAVE20': { code: 'SAVE20', discount: 20, type: 'percentage' },
  'FLAT15': { code: 'FLAT15', discount: 15, type: 'fixed' },
  'WELCOME': { code: 'WELCOME', discount: 15, type: 'percentage' },
  'PRINT50': { code: 'PRINT50', discount: 50, type: 'fixed' },
};

export const useCartStore = create<CartState>()(
  immer((set, get) => ({
    items: [],
    promoCode: null,

    addItem: (item) => set(state => {
      const existing = state.items.find(i =>
        i.productId === item.productId && i.size === item.size &&
        i.paper === item.paper && i.finish === item.finish &&
        i.lamination === item.lamination && i.sides === item.sides
      );
      if (existing) {
        existing.quantity += item.quantity;
      } else {
        state.items.push(item);
      }
    }),
    removeItem: (id) => set(state => {
      state.items = state.items.filter(i => i.id !== id);
    }),
    updateQuantity: (id, quantity) => set(state => {
      const item = state.items.find(i => i.id === id);
      if (item && quantity > 0) item.quantity = quantity;
    }),
    clearCart: () => set(state => {
      state.items = [];
      state.promoCode = null;
    }),
    applyPromoCode: (code) => {
      const promo = VALID_PROMOS[code.toUpperCase()];
      if (promo) {
        set(state => { state.promoCode = promo; });
        return true;
      }
      return false;
    },
    removePromoCode: () => set(state => { state.promoCode = null; }),

    getSubtotal: () => get().items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    getTax: () => get().getSubtotal() * 0.08,
    getShipping: () => {
      const subtotal = get().getSubtotal();
      if (subtotal >= 100) return 0;
      if (subtotal >= 50) return 5.99;
      return 9.99;
    },
    getDiscount: () => {
      const promo = get().promoCode;
      if (!promo) return 0;
      const subtotal = get().getSubtotal();
      if (promo.type === 'percentage') return subtotal * (promo.discount / 100);
      return Math.min(promo.discount, subtotal);
    },
    getTotal: () => {
      const s = get();
      return Math.max(0, s.getSubtotal() + s.getTax() + s.getShipping() - s.getDiscount());
    },
    getItemCount: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
  }))
);
