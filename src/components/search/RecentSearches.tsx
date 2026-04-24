'use client';

import { motion } from 'framer-motion';
import { Clock, X } from 'lucide-react';
import { useRecentSearches } from '@/hooks/useRecentSearches';

interface RecentSearchesProps {
  onSelect: (query: string) => void;
}

export function RecentSearches({ onSelect }: RecentSearchesProps) {
  const { recentSearches, removeRecentSearch, clearRecentSearches } =
    useRecentSearches();

  if (!recentSearches.length) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="mt-6"
      id="recent-searches"
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-foreground/80">
          Recent Searches
        </h3>
        <button
          onClick={clearRecentSearches}
          className="text-xs text-primary font-medium tap-effect cursor-pointer"
          id="clear-recent-searches"
        >
          Clear All
        </button>
      </div>

      <div className="space-y-1">
        {recentSearches.map((query, i) => (
          <motion.div
            key={query}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.03 }}
            className="flex items-center gap-3 py-2.5 px-3 rounded-xl hover:bg-white/[0.04] transition-colors group"
          >
            <Clock className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            <button
              onClick={() => onSelect(query)}
              className="flex-1 text-left text-sm text-foreground/80 cursor-pointer"
            >
              {query}
            </button>
            <button
              onClick={() => removeRecentSearch(query)}
              className="opacity-0 group-hover:opacity-100 p-1 rounded-full hover:bg-white/10 transition-all cursor-pointer"
            >
              <X className="w-3.5 h-3.5 text-muted-foreground" />
            </button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
