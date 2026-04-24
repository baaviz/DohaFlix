'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Play } from 'lucide-react';
import { useUIStore } from '@/store/useUIStore';

interface FixedWatchBarProps {
  onWatch: () => void;
  title: string;
}

export function FixedWatchBar({ onWatch }: FixedWatchBarProps) {
  const { isPlayerOpen } = useUIStore();

  return (
    <AnimatePresence>
      {!isPlayerOpen && (
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          className="fixed bottom-0 left-0 right-0 z-[60] bg-background/80 backdrop-blur-xl border-t border-white/10 p-4 lg:hidden"
          style={{
            paddingBottom: 'calc(env(safe-area-inset-bottom) + 16px)',
          }}
        >
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={onWatch}
            className="w-full relative overflow-hidden bg-white text-black font-semibold rounded-2xl py-4 tap-effect flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.2)]"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/5 to-transparent shimmer-effect" />
            <Play className="w-5 h-5 fill-black" />
            Watch Now
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
