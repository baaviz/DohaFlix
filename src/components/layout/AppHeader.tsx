'use client';

import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Search } from 'lucide-react';
import Link from 'next/link';
import { useUIStore } from '@/store/useUIStore';

export function AppHeader() {
  const pathname = usePathname();
  const { isHeaderVisible, isPlayerOpen } = useUIStore();

  const isGlobalHeaderRoute = 
    pathname === '/' || 
    pathname === '/favorites' || 
    pathname === '/genres' || 
    pathname === '/tv' || 
    pathname === '/anime';

  const shouldShow = isGlobalHeaderRoute && isHeaderVisible && !isPlayerOpen;

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.header
          initial={{ y: '-100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-2xl border-b border-border/50 pt-safe"
        >
          <div className="flex items-center justify-between px-5 py-3 max-w-5xl mx-auto">
            <Link href="/" className="tap-effect flex items-center gap-2">
              <div className="w-[30px] h-[30px] rounded-[10px] bg-gradient-to-tr from-primary to-amber-500 flex items-center justify-center shadow-lg shadow-primary/20">
                <span className="text-primary-foreground font-black text-lg tracking-tighter leading-none translate-y-[-0.5px]">D</span>
              </div>
              <h1 className="text-xl font-bold tracking-tight text-foreground -mb-0.5">
                Dohaflix
              </h1>
            </Link>
            
            <Link
              href="/search"
              className="tap-effect flex items-center justify-center w-9 h-9 rounded-full bg-surface-elevated border border-border/50 hover:bg-white/[0.08] transition-colors"
              aria-label="Search"
            >
              <Search className="w-4 h-4 text-foreground/80" />
            </Link>
          </div>
        </motion.header>
      )}
    </AnimatePresence>
  );
}
