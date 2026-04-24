'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, Film, Tv, Sparkles, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useUIStore } from '@/store/useUIStore';

const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/search', label: 'Search', icon: Search },
  { href: '/genres', label: 'Movies', icon: Film },
  { href: '/tv', label: 'Series', icon: Tv },
  { href: '/anime', label: 'Anime', icon: Sparkles },
  { href: '/favorites', label: 'Saved', icon: Heart },
];

export function BottomNav() {
  const pathname = usePathname();
  const { isBottomNavVisible, isPlayerOpen } = useUIStore();

  const isDetailsPage = pathname.match(/\/(movie|tv)\/\d+/);
  const shouldShow = isBottomNavVisible && !isPlayerOpen && !isDetailsPage;

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.nav
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          className="fixed bottom-0 left-0 right-0 z-50 border-t border-border/50 bg-background/85 backdrop-blur-2xl"
          id="bottom-navigation"
        >
          <div className="flex items-center justify-around px-1 pt-1.5 pb-safe max-w-5xl mx-auto">
            {navItems.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'tap-effect relative flex flex-col items-center gap-0.5 px-2 sm:px-3 py-1 rounded-xl transition-colors min-w-0 flex-1',
                    isActive
                      ? 'text-primary'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                  id={`nav-${item.label.toLowerCase()}`}
                  aria-label={item.label}
                >
                  <div className="relative">
                    <motion.div
                      animate={isActive ? { scale: [0.8, 1.1, 1] } : { scale: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <item.icon
                        className={cn(
                          'w-[22px] h-[22px] sm:w-[24px] sm:h-[24px] transition-all duration-200',
                          isActive && 'stroke-[2.5px]'
                        )}
                      />
                    </motion.div>
                    {isActive && (
                      <motion.div
                        layoutId="nav-indicator"
                        className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-primary"
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      />
                    )}
                  </div>
                  <span className="text-[9px] sm:text-[10px] font-medium leading-tight mt-0.5">
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
