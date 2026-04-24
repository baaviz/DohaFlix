'use client';

import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { PlayerModal } from '@/components/player/PlayerModal';
import { useWatchHistory } from '@/hooks/useWatchHistory';

interface WatchNowButtonProps {
  id: number;
  title: string;
  posterPath: string | null;
  backdropPath: string | null;
  voteAverage: number;
  releaseDate: string;
  mediaType?: 'movie' | 'tv';
  season?: number;
  episode?: number;
  variant?: 'default' | 'compact' | 'fixed';
}

export function WatchNowButton({
  id,
  title,
  posterPath,
  backdropPath,
  voteAverage,
  releaseDate,
  mediaType = 'movie',
  season,
  episode,
  variant = 'default',
}: WatchNowButtonProps) {
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  const { addToHistory } = useWatchHistory();

  const handleWatch = useCallback(() => {
    addToHistory({
      id,
      title,
      poster_path: posterPath,
      backdrop_path: backdropPath,
      vote_average: voteAverage,
      release_date: releaseDate,
      media_type: mediaType,
      season,
      episode,
      progressPercent: 5, // Set initial progress to 5% as requested
    });
    setIsPlayerOpen(true);
  }, [id, title, posterPath, backdropPath, voteAverage, releaseDate, mediaType, season, episode, addToHistory]);

  const handleClose = useCallback(() => {
    // Increase progress to simulate watching
    addToHistory({
      id,
      title,
      poster_path: posterPath,
      backdrop_path: backdropPath,
      vote_average: voteAverage,
      release_date: releaseDate,
      media_type: mediaType,
      season,
      episode,
      progressPercent: 20, // Final simulated progress
    });
    setIsPlayerOpen(false);
  }, [id, title, posterPath, backdropPath, voteAverage, releaseDate, mediaType, season, episode, addToHistory]);

  const buttonClasses = {
    default: 'w-full py-3.5 rounded-2xl text-[15px] gap-2.5',
    compact: 'px-4 py-2 rounded-lg text-xs gap-1.5',
    fixed: 'w-full py-4 rounded-2xl text-[16px] gap-2 shadow-[0_4px_30px_rgba(230,57,70,0.5)] bg-gradient-to-r from-primary to-rose-600',
  };

  const isCompact = variant === 'compact';

  const ButtonContent = (
    <motion.button
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      onClick={handleWatch}
      className={`flex items-center justify-center bg-primary text-primary-foreground font-semibold cursor-pointer transition-all hover:brightness-110 ${buttonClasses[variant]}`}
      id={`watch-now-${id}`}
    >
      <Play className={isCompact ? 'w-3.5 h-3.5 fill-current' : 'w-5 h-5 fill-current text-white'} />
      {isCompact ? 'Play' : 'Watch Now'}
    </motion.button>
  );

  return (
    <>
      {variant === 'fixed' ? (
        <div className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-background/80 backdrop-blur-xl border-t border-white/10 lg:hidden pb-[calc(env(safe-area-inset-bottom)+16px)]">
          {ButtonContent}
        </div>
      ) : (
        ButtonContent
      )}

      <PlayerModal
        isOpen={isPlayerOpen}
        onClose={handleClose}
        tmdbId={id}
        title={title}
        mediaType={mediaType}
        season={season}
        episode={episode}
      />
    </>
  );
}
