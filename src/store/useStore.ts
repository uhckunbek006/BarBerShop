import { create } from 'zustand';
import { Language } from '../i18n/dictionaries';

interface StoreState {
  language: Language;
  setLanguage: (lang: Language) => void;
  isBookingModalOpen: boolean;
  setBookingModalOpen: (isOpen: boolean) => void;
  isAuthModalOpen: boolean;
  setAuthModalOpen: (isOpen: boolean) => void;
  user: any | null; // Replace with proper type later
  setUser: (user: any | null) => void;
}

export const useStore = create<StoreState>((set) => ({
  language: 'ru',
  setLanguage: (lang) => set({ language: lang }),
  isBookingModalOpen: false,
  setBookingModalOpen: (isOpen) => set({ isBookingModalOpen: isOpen }),
  isAuthModalOpen: false,
  setAuthModalOpen: (isOpen) => set({ isAuthModalOpen: isOpen }),
  user: null,
  setUser: (user) => set({ user }),
}));
