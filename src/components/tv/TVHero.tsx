'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Star, Calendar, Tv } from 'lucide-react';
import { getBackdropUrl, getPosterUrl } from '@/lib/tmdb';
import { Badge } from '@/components/ui/badge';
import { FavoriteButton } from '@/components/movie/FavoriteButton';
import { WatchNowButton } from '@/components/movie/WatchNowButton';
import type { TMDBTVDetails } from '@/types/tmdb';

interface TVHeroProps {
  show: TMDBTVDetails;
}

export function TVHero({ show }: TVHeroProps) {
  const year = show.first_air_date?.split('-')[0];

  return (
    <div className="relative" id="tv-hero">
      {/* Backdrop */}
      <div className="relative w-full aspect-[16/10] lg:aspect-[21/9] overflow-hidden">
        {show.backdrop_path ? (
          <Image
            src={getBackdropUrl(show.backdrop_path, 'w1280')}
            alt={show.name}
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
            layoutId={`poster-tv-${show.id}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 350, damping: 30 }}
            className="relative w-[110px] sm:w-[130px] lg:w-[180px] min-w-[110px] sm:min-w-[130px] lg:min-w-[180px] aspect-[2/3] rounded-xl lg:rounded-2xl overflow-hidden shadow-2xl shadow-black/60 border border-white/10"
          >
            <Image
              src={getPosterUrl(show.poster_path, 'w500')}
              alt={show.name}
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
              {show.name}
            </h1>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-muted-foreground mb-3">
              {show.vote_average > 0 && (
                <span className="flex items-center gap-1 text-amber-400 font-semibold">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  {show.vote_average.toFixed(1)}
                </span>
              )}
              {year && (
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {year}
                </span>
              )}
              <span className="flex items-center gap-1">
                <Tv className="w-3 h-3" />
                {show.number_of_seasons} Season{show.number_of_seasons > 1 ? 's' : ''}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {show.genres?.slice(0, 4).map((genre) => (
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
                id={show.id}
                title={show.name}
                posterPath={show.poster_path}
                backdropPath={show.backdrop_path}
                voteAverage={show.vote_average}
                releaseDate={show.first_air_date}
                mediaType="tv"
                season={1}
                episode={1}
              />
            </div>
            <FavoriteButton
              item={{
                id: show.id,
                title: show.name,
                poster_path: show.poster_path,
                vote_average: show.vote_average,
                release_date: show.first_air_date,
                media_type: 'tv',
                addedAt: 0,
              }}
              size="md"
            />
          </div>

          {show.tagline && (
            <p className="text-sm italic text-muted-foreground">
              &ldquo;{show.tagline}&rdquo;
            </p>
          )}

          {show.overview && (
            <div>
              <h2 className="text-[15px] font-semibold mb-2">Overview</h2>
              <p className="text-[13px] sm:text-sm leading-relaxed text-foreground/75">
                {show.overview}
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
