/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Film, Star } from 'lucide-react';
import { SearchInput } from '@/components/search/SearchInput';
import { RecentSearches } from '@/components/search/RecentSearches';
import { MovieGridSkeleton } from '@/components/movie/Skeletons';
import { useRecentSearches } from '@/hooks/useRecentSearches';
import { getPosterUrl } from '@/lib/tmdb';
import type { TMDBMultiSearchResult, TMDBPaginatedResponse } from '@/types/tmdb';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<TMDBMultiSearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const { addRecentSearch } = useRecentSearches();
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const [trending, setTrending] = useState<TMDBMultiSearchResult[]>([]);

  useEffect(() => {
    fetch('/api/tmdb/trending')
      .then((res) => res.json())
      .then((data) => {
        if (data.results) {
          setTrending(
            data.results.map((r: TMDBMultiSearchResult) => ({ ...r, media_type: r.media_type || 'movie' }))
          );
        }
      })
      .catch((err) => console.error('Failed to fetch trending:', err));
  }, []);

  const doSearch = useCallback(
    async (searchQuery: string, searchPage: number = 1) => {
      if (!searchQuery.trim()) {
        setResults([]);
        setSearched(false);
        return;
      }

      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      abortControllerRef.current = new AbortController();

      setLoading(true);
      try {
        const res = await fetch(
          `/api/tmdb/search?query=${encodeURIComponent(searchQuery)}&page=${searchPage}`,
          { signal: abortControllerRef.current.signal }
        );
        const data: TMDBPaginatedResponse<TMDBMultiSearchResult> = await res.json();

        if (searchPage === 1) {
          setResults(data.results);
        } else {
          setResults((prev) => [...prev, ...data.results]);
        }
        setTotalPages(data.total_pages);
        setSearched(true);

        if (searchPage === 1 && data.results.length > 0) {
          addRecentSearch(searchQuery);
        }
      } catch (err: unknown) {
        if (err instanceof Error && err.name === 'AbortError') return; // Ignore expected aborts
        console.error('Search error:', err);
      } finally {
        if (abortControllerRef.current?.signal.aborted) return;
        setLoading(false);
      }
    },
    [addRecentSearch]
  );

  useEffect(() => {
    if (debounceTimer.current) clearTimeout(debounceTimer.current);

    if (!query.trim()) {
      setResults([]);
      setSearched(false);
      return;
    }

    debounceTimer.current = setTimeout(() => {
      setPage(1);
      doSearch(query, 1);
    }, 400);

    return () => {
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
    };
  }, [query, doSearch]);

  const loadMore = () => {
    if (page < totalPages && !loading) {
      const nextPage = page + 1;
      setPage(nextPage);
      doSearch(query, nextPage);
    }
  };

  const handleRecentSelect = (selectedQuery: string) => setQuery(selectedQuery);

  return (
    <div id="search-page">
      <div className="sticky top-0 z-40 glass border-b border-white/[0.06] pt-safe">
        <div className="px-5 lg:px-8 py-3">
          <h1 className="text-xl font-bold tracking-tight mb-3">Search</h1>
          <SearchInput
            value={query}
            onChange={setQuery}
            autoFocus
            placeholder="Search movies, series, anime..."
          />
        </div>
      </div>

      <div className="pt-4 pb-8">
        <AnimatePresence mode="wait">
          {!query && !searched && (
            <motion.div
              key="recent"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="px-5 lg:px-8"
            >
              <RecentSearches onSelect={handleRecentSelect} />
              <div className="flex flex-col items-center justify-center pt-20 text-center">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                  <Search className="w-7 h-7 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground max-w-[220px]">
                  Search for movies, TV series, or anime
                </p>
              </div>

              {/* Trending suggestions */}
              {trending.length > 0 && (
                <div className="mt-12 px-5 lg:px-8 pb-8">
                  <h3 className="text-[15px] font-semibold mb-4">Trending Now</h3>
                  <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-4 -mx-5 px-5 lg:-mx-8 lg:px-8">
                    {trending.map((item) => (
                      <Link
                        prefetch={true}
                        key={item.id}
                        href={item.media_type === 'tv' ? `/tv/${item.id}` : `/movie/${item.id}`}
                        className="tap-effect flex-shrink-0 w-[130px] sm:w-[150px] group"
                      >
                        <div className="relative aspect-[2/3] rounded-xl overflow-hidden bg-muted mb-2">
                          <Image
                            src={getPosterUrl(item.poster_path, 'w342')}
                            alt={item.title || item.name || ''}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                            sizes="150px"
                          />
                        </div>
                        <h4 className="text-[12px] font-medium leading-tight line-clamp-2">
                          {item.title || item.name}
                        </h4>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {loading && results.length === 0 && (
            <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <MovieGridSkeleton />
            </motion.div>
          )}

          {results.length > 0 && (
            <motion.div key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <p className="text-xs text-muted-foreground px-5 lg:px-8 mb-4">
                Results for &ldquo;{query}&rdquo;
              </p>
              {/* Multi-search grid */}
              <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 px-5 lg:px-8">
                {results.map((item, i) => {
                  const title = item.title || item.name || '';
                  const date = item.release_date || item.first_air_date || '';
                  const year = date?.split('-')[0];
                  const href = item.media_type === 'tv' ? `/tv/${item.id}` : `/movie/${item.id}`;

                  return (
                    <motion.div
                      key={`${item.media_type}-${item.id}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: Math.min(i * 0.04, 0.4) }}
                    >
                      <Link prefetch={true} href={href} className="tap-effect block group">
                        <div className="relative aspect-[2/3] rounded-xl overflow-hidden bg-muted mb-2 ring-1 ring-white/[0.04]">
                          <Image
                            src={getPosterUrl(item.poster_path, 'w342')}
                            alt={title}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                            sizes="175px"
                          />
                          {item.vote_average > 0 && (
                            <div className="absolute top-2 right-2 flex items-center gap-0.5 bg-black/70 backdrop-blur-sm rounded-md px-1.5 py-0.5">
                              <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                              <span className="text-[11px] font-semibold text-white">
                                {item.vote_average.toFixed(1)}
                              </span>
                            </div>
                          )}
                          {/* Media type badge */}
                          <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-sm rounded-md px-1.5 py-0.5">
                            <span className="text-[9px] font-semibold text-white/80 uppercase">
                              {item.media_type}
                            </span>
                          </div>
                        </div>
                        <h3 className="text-[13px] font-medium leading-tight line-clamp-2 text-foreground/90">
                          {title}
                        </h3>
                        {year && (
                          <p className="text-[11px] text-muted-foreground mt-0.5">{year}</p>
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              {page < totalPages && (
                <div className="flex justify-center mt-8">
                  <button
                    onClick={loadMore}
                    disabled={loading}
                    className="tap-effect px-6 py-2.5 rounded-xl bg-white/[0.08] text-sm font-medium hover:bg-white/[0.12] transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    {loading ? 'Loading...' : 'Load More'}
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {searched && !loading && results.length === 0 && query.trim() && (
            <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center justify-center pt-20 text-center">
              <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
                <Film className="w-7 h-7 text-muted-foreground" />
              </div>
              <h3 className="text-sm font-semibold mb-1">No results found</h3>
              <p className="text-xs text-muted-foreground max-w-[200px]">Try a different search term</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
