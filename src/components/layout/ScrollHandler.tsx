'use client';

import { useEffect, useRef } from 'react';
import { useUIStore } from '@/store/useUIStore';

export function ScrollHandler() {
  const { setBottomNavVisible } = useUIStore();
  const lastScrollY = useRef(0);

  useEffect(() => {
    // Ensure it's visible on mount
    setBottomNavVisible(true);

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        // Scrolling down
        setBottomNavVisible(false);
      } else if (currentScrollY < lastScrollY.current || currentScrollY < 50) {
        // Scrolling up or near top
        setBottomNavVisible(true);
      }
      
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      setBottomNavVisible(true);
    };
  }, [setBottomNavVisible]);

  return null;
}
