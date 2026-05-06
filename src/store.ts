import { create } from 'zustand';

type Category = 'physics' | 'chemistry' | 'biology' | 'tests';

interface AppState {
  activeTab: string;
  activeCategory: Category;
  mobileMenuOpen: boolean;
  
  setActiveTab: (tab: string) => void;
  setActiveCategory: (category: Category) => void;
  setMobileMenuOpen: (open: boolean) => void;
}

export const useStore = create<AppState>((set) => ({
  activeTab: 'refraction',
  activeCategory: 'physics',
  mobileMenuOpen: false,

  setActiveTab: (tab) => set({ activeTab: tab }),
  setActiveCategory: (category) => set({ activeCategory: category }),
  setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),
}));
