'use client';

import { useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useDragControls } from 'framer-motion';
import { X } from 'lucide-react';
import { VidrockPlayer } from './VidrockPlayer';
import { useUIStore } from '@/store/useUIStore';

interface PlayerModalProps {
  isOpen: boolean;
  onClose: () => void;
  tmdbId: number;
  title: string;
  mediaType?: 'movie' | 'tv';
  season?: number;
  episode?: number;
}

export function PlayerModal({
  isOpen,
  onClose,
  tmdbId,
  title,
  mediaType = 'movie',
  season,
  episode,
}: PlayerModalProps) {
  const dragControls = useDragControls();
  const { setPlayerOpen } = useUIStore();

  // Sync with global store to hide bottom nav & header
  useEffect(() => {
    setPlayerOpen(isOpen);
    return () => setPlayerOpen(false);
  }, [isOpen, setPlayerOpen]);

  // Lock body scroll
  useEffect(() => {
    if (isOpen) {
      const scrollY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.left = '0';
      document.body.style.right = '0';
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.left = '';
        document.body.style.right = '';
        document.body.style.overflow = '';
        window.scrollTo(0, scrollY);
      };
    }
  }, [isOpen]);

  // Escape key
  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, handleKey]);

  const episodeLabel =
    mediaType === 'tv' && season && episode
      ? ` — S${season}:E${episode}`
      : '';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.98 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-xl"
          id="player-modal"
        >
          {/* Swipe handle zone */}
          <motion.div
            drag="y"
            dragControls={dragControls}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={0.4}
            onDragEnd={(_, info) => {
              if (info.offset.y > 100) onClose();
            }}
            className="flex flex-col h-full"
            style={{
              paddingTop: 'env(safe-area-inset-top, 0px)',
              paddingBottom: 'env(safe-area-inset-bottom, 0px)',
              paddingLeft: 'env(safe-area-inset-left, 0px)',
              paddingRight: 'env(safe-area-inset-right, 0px)',
            }}
          >
            {/* Top bar */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex items-center justify-between px-4 py-3 flex-shrink-0"
            >
              <div className="flex-1 min-w-0 mr-4">
                <h3 className="text-sm font-medium text-white/80 truncate">
                  {title}{episodeLabel}
                </h3>
              </div>
              <button
                onClick={onClose}
                className="tap-effect flex items-center justify-center w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer flex-shrink-0"
                id="close-player"
                aria-label="Close player"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </motion.div>

            {/* Player */}
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="flex-1 min-h-0"
            >
              <VidrockPlayer
                tmdbId={tmdbId}
                title={title}
                mediaType={mediaType}
                season={season}
                episode={episode}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
