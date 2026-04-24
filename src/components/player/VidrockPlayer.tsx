'use client';

import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { getVidrockMovieUrl, getVidrockTVUrl } from '@/lib/local-storage';

interface VidrockPlayerProps {
  tmdbId: number;
  title: string;
  mediaType?: 'movie' | 'tv';
  season?: number;
  episode?: number;
}

export function VidrockPlayer({
  tmdbId,
  title,
  mediaType = 'movie',
  season,
  episode,
}: VidrockPlayerProps) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retryKey, setRetryKey] = useState(0);

  const url =
    mediaType === 'tv' && season !== undefined && episode !== undefined
      ? getVidrockTVUrl(tmdbId, season, episode)
      : getVidrockMovieUrl(tmdbId);

  const handleLoad = useCallback(() => {
    setLoading(false);
    setError(false);
  }, []);

  const handleError = useCallback(() => {
    setLoading(false);
    setError(true);
  }, []);

  const retry = useCallback(() => {
    setLoading(true);
    setError(false);
    setRetryKey((k) => k + 1);
  }, []);

  return (
    <div className="relative w-full h-full bg-black" id="vidrock-player">
      {/* Loading spinner */}
      {loading && !error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
            className="w-10 h-10 border-2 border-white/15 border-t-primary rounded-full mb-4"
          />
          <p className="text-sm text-white/50">Loading player…</p>
        </div>
      )}

      {/* Error state */}
      {error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10 px-8 text-center">
          <AlertTriangle className="w-10 h-10 text-amber-400 mb-4" />
          <p className="text-sm font-medium text-white mb-1">Player unavailable</p>
          <p className="text-xs text-white/40 mb-5 max-w-[260px]">
            Could not load the player. Check your connection and try again.
          </p>
          <button
            onClick={retry}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 text-sm font-medium text-white hover:bg-white/15 transition-colors cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            Retry
          </button>
        </div>
      )}

      {/* Iframe — NO sandbox attribute for Vidrock compatibility */}
      {!error && (
        <iframe
          key={retryKey}
          src={url}
          title={`Watch ${title}`}
          className="w-full h-full border-0"
          allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          onLoad={handleLoad}
          onError={handleError}
        />
      )}
    </div>
  );
}
