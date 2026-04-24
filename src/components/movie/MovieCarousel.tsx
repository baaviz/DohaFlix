'use client';

import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { MovieCard } from './MovieCard';
import type { TMDBMovie } from '@/types/tmdb';

interface MovieCarouselProps {
  title: string;
  movies: TMDBMovie[];
  viewAllHref?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function MovieCarousel({
  title,
  movies,
  viewAllHref,
  size = 'md',
}: MovieCarouselProps) {
  if (!movies?.length) return null;

  return (
    <section className="mb-8" id={`section-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex items-center justify-between px-5 lg:px-8 mb-3">
        <h2 className="text-lg font-bold tracking-tight">{title}</h2>
        {viewAllHref && (
          <Link
            href={viewAllHref}
            className="tap-effect flex items-center gap-0.5 text-xs font-medium text-primary"
          >
            See All
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>
      <div className="flex gap-3 overflow-x-auto no-scrollbar px-5 lg:px-8 scroll-snap-x fade-edge-right">
        {movies.map((movie, i) => (
          <MovieCard key={movie.id} movie={movie} index={i} size={size} />
        ))}
      </div>
    </section>
  );
}
