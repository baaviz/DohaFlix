/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Film, Tv, Heart, Check, Play } from 'lucide-react';
import { useUIStore } from '@/store/useUIStore';

export function FirstLaunchModal() {
  const { setOnboarded } = useUIStore();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const isDone = localStorage.getItem('dohaflix_onboarded');
    if (!isDone) {
      setOnboarded(false);
      setShow(true);
    }
  }, [setOnboarded]);

  const handleDismiss = () => {
    localStorage.setItem('dohaflix_onboarded', 'true');
    setOnboarded(true);
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[300] bg-black/80 backdrop-blur-md flex items-center justify-center p-5 pt-[max(env(safe-area-inset-top),20px)]"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="w-full max-w-sm bg-surface rounded-3xl overflow-hidden shadow-2xl border border-white/[0.08]"
          >
            {/* Header Art */}
            <div className="relative h-32 bg-gradient-to-tr from-primary/80 to-amber-500/80 flex items-center justify-center">
              <div className="absolute inset-0 bg-black/20" />
              <div className="w-16 h-16 rounded-[20px] bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-2xl z-10">
                <Play className="w-8 h-8 text-white fill-white ml-1" />
              </div>
            </div>

            <div className="p-6">
              <h2 className="text-2xl font-bold tracking-tight mb-2 text-center">
                Welcome to Dohaflix
              </h2>
              <p className="text-sm text-muted-foreground text-center mb-6">
                Your premium pocket cinema.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/[0.06] flex items-center justify-center flex-shrink-0">
                    <Film className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">Movies & Anime</h3>
                    <p className="text-xs text-muted-foreground leading-snug">Discover limitless entertainment</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/[0.06] flex items-center justify-center flex-shrink-0">
                    <Heart className="w-5 h-5 text-amber-500" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">Save Favorites</h3>
                    <p className="text-xs text-muted-foreground leading-snug">Build your personal watchlist</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/[0.06] flex items-center justify-center flex-shrink-0">
                    <Tv className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">Continue Watching</h3>
                    <p className="text-xs text-muted-foreground leading-snug">Pick up right where you left off</p>
                  </div>
                </div>
              </div>

              <button
                onClick={handleDismiss}
                className="tap-effect w-full py-4 rounded-2xl bg-foreground text-background font-semibold flex items-center justify-center gap-2 text-sm shadow-xl cursor-pointer"
              >
                Start Watching
                <Check className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
