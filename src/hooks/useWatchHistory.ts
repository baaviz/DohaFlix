/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import { useState, useEffect, useCallback } from 'react';
import type { WatchHistoryEntry } from '@/types/tmdb';
import {
  getWatchHistory,
  addToWatchHistory as addEntry,
  removeFromWatchHistory as removeEntry,
  clearWatchHistory as clearAll,
} from '@/lib/local-storage';

export function useWatchHistory() {
  const [history, setHistory] = useState<WatchHistoryEntry[]>([]);

  useEffect(() => {
    setHistory(getWatchHistory());

    const handleUpdate = () => setHistory(getWatchHistory());
    window.addEventListener('watch-history-updated', handleUpdate);
    return () => window.removeEventListener('watch-history-updated', handleUpdate);
  }, []);

  const addToHistory = useCallback((entry: Omit<WatchHistoryEntry, 'watchedAt'>) => {
    addEntry(entry);
    setHistory(getWatchHistory());
    window.dispatchEvent(new Event('watch-history-updated'));
  }, []);

  const removeFromHistory = useCallback((id: number, mediaType: 'movie' | 'tv' = 'movie') => {
    removeEntry(id, mediaType);
    setHistory(getWatchHistory());
    window.dispatchEvent(new Event('watch-history-updated'));
  }, []);

  const clearHistory = useCallback(() => {
    clearAll();
    setHistory([]);
    window.dispatchEvent(new Event('watch-history-updated'));
  }, []);

  return { history, addToHistory, removeFromHistory, clearHistory };
}
