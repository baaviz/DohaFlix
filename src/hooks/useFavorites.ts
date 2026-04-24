/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import { useState, useEffect, useCallback } from 'react';
import type { FavoriteItem } from '@/types/tmdb';
import {
  getFavorites,
  toggleFavorite as toggleFav,
  isFavorite as checkFav,
} from '@/lib/local-storage';

export function useFavorites() {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);

  useEffect(() => {
    setFavorites(getFavorites());

    const handleUpdate = () => setFavorites(getFavorites());
    window.addEventListener('storage', handleUpdate);
    window.addEventListener('favorites-updated', handleUpdate);
    return () => {
      window.removeEventListener('storage', handleUpdate);
      window.removeEventListener('favorites-updated', handleUpdate);
    };
  }, []);

  const toggleFavorite = useCallback((item: FavoriteItem) => {
    const isNowFavorite = toggleFav(item);
    setFavorites(getFavorites());
    window.dispatchEvent(new Event('favorites-updated'));
    return isNowFavorite;
  }, []);

  const checkIsFavorite = useCallback((id: number, mediaType: 'movie' | 'tv' = 'movie') => {
    return checkFav(id, mediaType);
  }, []);

  return { favorites, toggleFavorite, isFavorite: checkIsFavorite };
}
