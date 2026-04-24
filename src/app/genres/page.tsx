'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, ChevronDown } from 'lucide-react';
import { MovieGrid } from '@/components/movie/MovieGrid';
import { MovieGridSkeleton } from '@/components/movie/Skeletons';
import type { TMDBGenre, TMDBMovie, TMDBPaginatedResponse } from '@/types/tmdb';

const SORT_OPTIONS = [
  { value: 'popularity.desc', label: 'Most Popular' },
  { value: 'vote_average.desc', label: 'Highest Rated' },
  { value: 'primary_release_date.desc', label: 'Newest First' },
  { value: 'vote_count.desc', label: 'Most Voted' },
];

const GENRE_ICONS: Record<number, string> = {
  28: '💥', 12: '🧭', 16: '🎨', 35: '😂', 80: '🔍',
  99: '📹', 18: '🎭', 10751: '👨‍👩‍👧', 14: '🧙', 36: '📜',
  27: '👻', 10402: '🎵', 9648: '🕵️', 10749: '💕', 878: '🚀',
  10770: '📺', 53: '😰', 10752: '⚔️', 37: '🤠',
};

export default function GenresPage() {
  const [genres, setGenres] = useState<TMDBGenre[]>([]);
  const [selectedGenre, setSelectedGenre] = useState<TMDBGenre | null>(null);
  const [movies, setMovies] = useState<TMDBMovie[]>([]);
  const [loading, setLoading] = useState(false);
  const [genresLoading, setGenresLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [sortBy, setSortBy] = useState('popularity.desc');
  const [showSort, setShowSort] = useState(false);

  // Fetch genres
  useEffect(() => {
    async function fetchGenres() {
      try {
        const res = await fetch('/api/tmdb/genres');
        const data = await res.json();
        setGenres(data.genres || []);
      } catch (err) {
        console.error('Failed to fetch genres:', err);
      } finally {
        setGenresLoading(false);
      }
    }
    fetchGenres();
  }, []);

  const fetchMovies = useCallback(
    async (genreId: number, sortOption: string, pageNum: number) => {
      setLoading(true);
      try {
        const res = await fetch(
          `/api/tmdb/discover?genreId=${genreId}&sortBy=${sortOption}&page=${pageNum}`
        );
        const data: TMDBPaginatedResponse<TMDBMovie> = await res.json();

        if (pageNum === 1) {
          setMovies(data.results);
        } else {
          setMovies((prev) => [...prev, ...data.results]);
        }
        setTotalPages(data.total_pages);
      } catch (err) {
        console.error('Failed to fetch movies:', err);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const handleGenreSelect = (genre: TMDBGenre) => {
    setSelectedGenre(genre);
    setPage(1);
    setMovies([]);
    fetchMovies(genre.id, sortBy, 1);
  };

  const handleSortChange = (value: string) => {
    setSortBy(value);
    setShowSort(false);
    if (selectedGenre) {
      setPage(1);
      setMovies([]);
      fetchMovies(selectedGenre.id, value, 1);
    }
  };

  const loadMore = () => {
    if (selectedGenre && page < totalPages && !loading) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchMovies(selectedGenre.id, sortBy, nextPage);
    }
  };

  return (
    <div id="genres-page" className="pt-[calc(env(safe-area-inset-top)+60px)]">
      {/* Header */}
      <div className="sticky top-[calc(env(safe-area-inset-top)+60px)] z-30 glass border-b border-border/50">
        <div className="flex items-center justify-end px-5 py-2 min-h-[48px]">
          {selectedGenre && (
            <button
              onClick={() => setShowSort(!showSort)}
              className="tap-effect flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.08] text-xs font-medium cursor-pointer"
              id="sort-toggle"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Sort
              <ChevronDown className={`w-3 h-3 transition-transform ${showSort ? 'rotate-180' : ''}`} />
            </button>
          )}
        </div>

        {/* Sort dropdown */}
        <AnimatePresence>
          {showSort && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-white/[0.04]"
            >
              <div className="flex gap-2 px-5 py-3 overflow-x-auto no-scrollbar">
                {SORT_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => handleSortChange(opt.value)}
                    className={`tap-effect flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      sortBy === opt.value
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-white/[0.06] text-foreground/70'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="pt-4 pb-8">
        {/* Genre chips */}
        <div className="flex flex-wrap gap-2 px-5 mb-6">
          {genresLoading
            ? Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="h-9 w-24 rounded-full animate-shimmer" />
              ))
            : genres.map((genre, i) => (
                <motion.button
                  key={genre.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.02 }}
                  onClick={() => handleGenreSelect(genre)}
                  className={`tap-effect flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                    selectedGenre?.id === genre.id
                      ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20'
                      : 'bg-white/[0.06] text-foreground/70 hover:bg-white/[0.1]'
                  }`}
                  id={`genre-${genre.id}`}
                >
                  <span>{GENRE_ICONS[genre.id] || '🎬'}</span>
                  {genre.name}
                </motion.button>
              ))}
        </div>

        {/* Movies grid */}
        {loading && movies.length === 0 && <MovieGridSkeleton />}

        {movies.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-xs text-muted-foreground px-5 mb-4">
              {selectedGenre?.name} Movies
            </p>
            <MovieGrid movies={movies} />

            {page < totalPages && (
              <div className="flex justify-center mt-8">
                <button
                  onClick={loadMore}
                  disabled={loading}
                  className="tap-effect px-6 py-2.5 rounded-xl bg-white/[0.08] text-sm font-medium hover:bg-white/[0.12] transition-colors disabled:opacity-50 cursor-pointer"
                  id="load-more-genres"
                >
                  {loading ? 'Loading...' : 'Load More'}
                </button>
              </div>
            )}
          </motion.div>
        )}

        {/* Empty state */}
        {!selectedGenre && !genresLoading && (
          <div className="flex flex-col items-center justify-center pt-10 text-center px-5">
            <p className="text-sm text-muted-foreground">
              Select a genre to discover movies
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
