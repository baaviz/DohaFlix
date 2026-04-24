/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  getRecentSearches,
  addRecentSearch as addSearch,
  removeRecentSearch as removeSearch,
  clearRecentSearches as clearSearches,
} from '@/lib/local-storage';

export function useRecentSearches() {
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  useEffect(() => {
    setRecentSearches(getRecentSearches());
  }, []);

  const addRecentSearch = useCallback((query: string) => {
    addSearch(query);
    setRecentSearches(getRecentSearches());
  }, []);

  const removeRecentSearch = useCallback((query: string) => {
    removeSearch(query);
    setRecentSearches(getRecentSearches());
  }, []);

  const clearRecentSearches = useCallback(() => {
    clearSearches();
    setRecentSearches([]);
  }, []);

  return {
    recentSearches,
    addRecentSearch,
    removeRecentSearch,
    clearRecentSearches,
  };
}
