'use client';

import { MovieCard } from './MovieCard';
import type { TMDBMovie } from '@/types/tmdb';

interface MovieGridProps {
  movies: TMDBMovie[];
}

export function MovieGrid({ movies }: MovieGridProps) {
  if (!movies?.length) return null;

  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 px-5 lg:px-8" id="movie-grid">
      {movies.map((movie, i) => (
        <div key={movie.id} className="w-full">
          <MovieCard movie={movie} index={i} size="sm" />
        </div>
      ))}
    </div>
  );
}
