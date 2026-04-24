import { create } from 'zustand';

interface UIState {
  isPlayerOpen: boolean;
  setPlayerOpen: (isOpen: boolean) => void;
  
  isHeaderVisible: boolean;
  setHeaderVisible: (isVisible: boolean) => void;
  
  isBottomNavVisible: boolean;
  setBottomNavVisible: (isVisible: boolean) => void;
  
  isOnboarded: boolean;
  setOnboarded: (onboarded: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  isPlayerOpen: false,
  setPlayerOpen: (isOpen) => set({ isPlayerOpen: isOpen }),
  
  isHeaderVisible: true,
  setHeaderVisible: (isVisible) => set({ isHeaderVisible: isVisible }),
  
  isBottomNavVisible: true,
  setBottomNavVisible: (isVisible) => set({ isBottomNavVisible: isVisible }),

  isOnboarded: true, // Default true to avoid flash. useEffect checks localStorage.
  setOnboarded: (onboarded) => set({ isOnboarded: onboarded }),
}));
