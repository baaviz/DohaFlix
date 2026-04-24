'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Play } from 'lucide-react';
import { getBackdropUrl } from '@/lib/tmdb';
import type { TMDBMovie } from '@/types/tmdb';

interface FeaturedHeroProps {
  movies: TMDBMovie[];
}

export function FeaturedHero({ movies }: FeaturedHeroProps) {
  const [current, setCurrent] = useState(0);
  const featured = movies.slice(0, 5);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % featured.length);
  }, [featured.length]);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  if (!featured.length) return null;

  const movie = featured[current];

  return (
    <div className="relative mx-4 sm:mx-5 lg:mx-8 mb-8 rounded-2xl lg:rounded-3xl overflow-hidden" id="featured-hero">
      <Link href={`/movie/${movie.id}`} className="tap-effect block">
        <div className="relative aspect-[16/9] lg:aspect-[21/9]">
          <AnimatePresence mode="wait">
            <motion.div
              key={movie.id}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0"
            >
              <Image
                src={getBackdropUrl(movie.backdrop_path, 'w1280')}
                alt={movie.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 960px"
              />
            </motion.div>
          </AnimatePresence>

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />

          {/* Content */}
          <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={movie.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="max-w-xl"
              >
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-1.5 leading-tight drop-shadow-lg">
                  {movie.title}
                </h2>
                <div className="flex items-center gap-3 text-xs sm:text-sm text-white/70 mb-3">
                  {movie.vote_average > 0 && (
                    <span className="flex items-center gap-1 text-amber-400 font-semibold">
                      <Star className="w-3 h-3 fill-amber-400" />
                      {movie.vote_average.toFixed(1)}
                    </span>
                  )}
                  {movie.release_date && (
                    <span>{movie.release_date.split('-')[0]}</span>
                  )}
                </div>
                <p className="hidden sm:line-clamp-2 text-sm text-white/60 mb-4 max-w-lg">
                  {movie.overview}
                </p>
                <div className="flex items-center gap-2">
                  <span className="flex items-center gap-1.5 text-xs sm:text-sm font-medium bg-white/15 backdrop-blur-sm rounded-full px-4 py-2 border border-white/10">
                    <Play className="w-3 h-3 fill-white" />
                    View Details
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dot indicators */}
          <div className="absolute bottom-4 right-4 lg:bottom-6 lg:right-6 flex gap-1.5">
            {featured.map((_, i) => (
              <button
                key={i}
                onClick={(e) => {
                  e.preventDefault();
                  setCurrent(i);
                }}
                className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
                  i === current
                    ? 'w-6 bg-white'
                    : 'w-1.5 bg-white/30 hover:bg-white/50'
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </Link>
    </div>
  );
}
