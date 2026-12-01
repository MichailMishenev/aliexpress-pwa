import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '../types';

interface FavState {
  items: Product[];
  toggle: (product: Product) => void;
  has: (id: number) => boolean;
}

export const useFavStore = create<FavState>()(
  persist(
    (set, get) => ({
      items: [],
      toggle: (product) =>
        set((s) => {
          const exists = s.items.some((p) => p.id === product.id);
          return {
            items: exists
              ? s.items.filter((p) => p.id !== product.id)
              : [...s.items, product],
          };
        }),
      has: (id) => get().items.some((p) => p.id === id),
    }),
    { name: 'fav-storage' }
  )
);
