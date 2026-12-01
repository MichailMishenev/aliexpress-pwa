import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SearchState {
  history: string[];
  push: (q: string) => void;
  remove: (q: string) => void;
  clear: () => void;
}

export const useSearchStore = create<SearchState>()(
  persist(
    (set) => ({
      history: [],
      push: (q) =>
        set((s) => {
          if (!s.history.includes(q)) {
            return { history: [q, ...s.history].slice(0, 10) };
          }
          return s;
        }),
      remove: (q) =>
        set((s) => ({ history: s.history.filter((h) => h !== q) })),
      clear: () => set({ history: [] }),
    }),
    { name: 'search-storage' }
  )
);
