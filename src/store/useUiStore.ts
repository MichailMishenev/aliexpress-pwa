import { create } from 'zustand';

interface UiState {
  isCatalogOpen: boolean;
  isMobileSearchOpen: boolean;
  searchQuery: string;
  toggleCatalog: () => void;
  closeCatalog: () => void;
  openMobileSearch: () => void;
  closeMobileSearch: () => void;
  setSearchQuery: (q: string) => void;
}

export const useUiStore = create<UiState>((set) => ({
  isCatalogOpen: false,
  isMobileSearchOpen: false,
  searchQuery: '',
  toggleCatalog: () =>
    set((s) => ({
      isCatalogOpen: !s.isCatalogOpen,
      isMobileSearchOpen: false,
    })),
  closeCatalog: () => set({ isCatalogOpen: false }),
  openMobileSearch: () =>
    set({ isMobileSearchOpen: true, isCatalogOpen: false }),
  closeMobileSearch: () => set({ isMobileSearchOpen: false }),
  setSearchQuery: (q) => set({ searchQuery: q }),
}));
