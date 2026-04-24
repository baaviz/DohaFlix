/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useFavorites } from '@/hooks/useFavorites';
import type { FavoriteItem } from '@/types/tmdb';

interface FavoriteButtonProps {
  item: FavoriteItem;
  size?: 'sm' | 'md';
}

export function FavoriteButton({ item, size = 'md' }: FavoriteButtonProps) {
  const { toggleFavorite, isFavorite } = useFavorites();
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    setIsFav(isFavorite(item.id, item.media_type));
  }, [isFavorite, item.id, item.media_type]);

  const handleToggle = () => {
    const newState = toggleFavorite(item);
    setIsFav(newState);
  };

  const iconSize = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';
  const btnSize = size === 'sm' ? 'p-2' : 'p-2.5';

  return (
    <motion.button
      whileTap={{ scale: 0.85 }}
      onClick={handleToggle}
      className={`${btnSize} rounded-full transition-all duration-200 cursor-pointer ${
        isFav
          ? 'bg-red-500/20 text-red-400'
          : 'bg-white/[0.08] text-foreground/60 hover:text-foreground'
      }`}
      aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
      id={`favorite-btn-${item.media_type}-${item.id}`}
    >
      <motion.div
        animate={isFav ? { scale: [1, 1.3, 1] } : {}}
        transition={{ duration: 0.3 }}
      >
        <Heart className={`${iconSize} ${isFav ? 'fill-red-400' : ''}`} />
      </motion.div>
    </motion.button>
  );
}
