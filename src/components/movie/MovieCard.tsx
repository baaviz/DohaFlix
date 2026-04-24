'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { getPosterUrl } from '@/lib/tmdb';
import type { TMDBMovie } from '@/types/tmdb';

interface MovieCardProps {
  movie: TMDBMovie;
  index?: number;
  size?: 'sm' | 'md' | 'lg';
}

const sizeClasses = {
  sm: 'w-[110px] min-w-[110px] sm:w-[130px] sm:min-w-[130px]',
  md: 'w-[140px] min-w-[140px] sm:w-[160px] sm:min-w-[160px] lg:w-[175px] lg:min-w-[175px]',
  lg: 'w-[160px] min-w-[160px] sm:w-[180px] sm:min-w-[180px] lg:w-[200px] lg:min-w-[200px]',
};

export function MovieCard({ movie, index = 0, size = 'md' }: MovieCardProps) {
  const year = movie.release_date?.split('-')[0];
  const rating = movie.vote_average?.toFixed(1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.04, 0.4), duration: 0.3 }}
      className={`${sizeClasses[size]} flex-shrink-0`}
    >
      <Link
        href={`/movie/${movie.id}`}
        prefetch={true}
        className="block group"
        id={`movie-card-${movie.id}`}
      >
        <motion.div 
          whileTap={{ scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          className="relative aspect-[2/3] rounded-xl overflow-hidden bg-muted mb-2 ring-1 ring-white/[0.04]"
        >
          <motion.div 
            layoutId={`poster-movie-${movie.id}`}
            className="absolute inset-0"
          >
            <Image
              src={getPosterUrl(movie.poster_path, size === 'sm' ? 'w185' : 'w342')}
              alt={movie.title}
              fill
              className="object-cover"
              sizes={size === 'sm' ? '130px' : size === 'md' ? '175px' : '200px'}
            />
          </motion.div>
          {/* Rating badge */}
          {movie.vote_average > 0 && (
            <div className="absolute top-2 right-2 flex items-center gap-0.5 bg-black/70 backdrop-blur-sm rounded-md px-1.5 py-0.5">
              <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
              <span className="text-[11px] font-semibold text-white">
                {rating}
              </span>
            </div>
          )}
          {/* Hover overlay on desktop */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200" />
        </motion.div>
        <h3 className="text-[13px] font-medium leading-tight line-clamp-2 text-foreground/90 px-1">
          {movie.title}
        </h3>
        {year && (
          <p className="text-[11px] text-muted-foreground mt-0.5 px-1">{year}</p>
        )}
      </Link>
    </motion.div>
  );
}
