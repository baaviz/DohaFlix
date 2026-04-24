'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Star, Clock, Calendar } from 'lucide-react';
import { getBackdropUrl, getPosterUrl } from '@/lib/tmdb';
import { Badge } from '@/components/ui/badge';
import { FavoriteButton } from './FavoriteButton';
import { WatchNowButton } from './WatchNowButton';
import type { TMDBMovieDetails } from '@/types/tmdb';

interface MovieHeroProps {
  movie: TMDBMovieDetails;
}

function formatRuntime(minutes: number | null): string {
  if (!minutes) return '';
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

export function MovieHero({ movie }: MovieHeroProps) {
  const year = movie.release_date?.split('-')[0];
  const runtime = formatRuntime(movie.runtime);

  return (
    <div className="relative" id="movie-hero">
      {/* Backdrop */}
      <div className="relative w-full aspect-[16/10] lg:aspect-[21/9] overflow-hidden">
        {movie.backdrop_path ? (
          <Image
            src={getBackdropUrl(movie.backdrop_path, 'w1280')}
            alt={movie.title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        ) : (
          <div className="w-full h-full bg-muted" />
        )}
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/30 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative -mt-36 sm:-mt-40 px-5 lg:px-8 z-10 max-w-4xl mx-auto">
        <div className="flex gap-4 lg:gap-6">
          {/* Poster */}
          <motion.div
            layoutId={`poster-movie-${movie.id}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 350, damping: 30 }}
            className="relative w-[110px] sm:w-[130px] lg:w-[180px] min-w-[110px] sm:min-w-[130px] lg:min-w-[180px] aspect-[2/3] rounded-xl lg:rounded-2xl overflow-hidden shadow-2xl shadow-black/60 border border-white/10"
          >
            <Image
              src={getPosterUrl(movie.poster_path, 'w500')}
              alt={movie.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 640px) 110px, (max-width: 1024px) 130px, 180px"
            />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex-1 pt-10 sm:pt-12 min-w-0"
          >
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight leading-tight mb-2">
              {movie.title}
            </h1>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-muted-foreground mb-3">
              {movie.vote_average > 0 && (
                <span className="flex items-center gap-1 text-amber-400 font-semibold">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  {movie.vote_average.toFixed(1)}
                </span>
              )}
              {year && (
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {year}
                </span>
              )}
              {runtime && (
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {runtime}
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5 mb-2">
              {movie.genres?.slice(0, 4).map((genre) => (
                <Badge
                  key={genre.id}
                  variant="secondary"
                  className="text-[10px] font-medium rounded-full px-2.5 py-0.5 bg-white/[0.08] text-foreground/80 border-0"
                >
                  {genre.name}
                </Badge>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.35 }}
          className="mt-5 space-y-4"
        >
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <WatchNowButton
                id={movie.id}
                title={movie.title}
                posterPath={movie.poster_path}
                backdropPath={movie.backdrop_path}
                voteAverage={movie.vote_average}
                releaseDate={movie.release_date}
                mediaType="movie"
              />
            </div>
            <FavoriteButton
              item={{
                id: movie.id,
                title: movie.title,
                poster_path: movie.poster_path,
                vote_average: movie.vote_average,
                release_date: movie.release_date,
                media_type: 'movie',
                addedAt: 0,
              }}
              size="md"
            />
          </div>

          {movie.tagline && (
            <p className="text-sm italic text-muted-foreground">
              &ldquo;{movie.tagline}&rdquo;
            </p>
          )}

          {movie.overview && (
            <div>
              <h2 className="text-[15px] font-semibold mb-2">Overview</h2>
              <p className="text-[13px] sm:text-sm leading-relaxed text-foreground/75">
                {movie.overview}
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
