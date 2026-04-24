/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, ChevronDown } from 'lucide-react';
import { getStillUrl } from '@/lib/tmdb';
import { WatchNowButton } from '@/components/movie/WatchNowButton';
import type { TMDBSeason, TMDBEpisode, TMDBTVDetails } from '@/types/tmdb';

interface SeasonEpisodesProps {
  tvShow: TMDBTVDetails;
}

export function SeasonEpisodes({ tvShow }: SeasonEpisodesProps) {
  const validSeasons = tvShow.seasons.filter((s) => s.season_number > 0);
  const [selectedSeason, setSelectedSeason] = useState<number>(
    validSeasons[0]?.season_number || 1
  );
  const [episodes, setEpisodes] = useState<TMDBEpisode[]>([]);
  const [loading, setLoading] = useState(false);
  const [showSeasonPicker, setShowSeasonPicker] = useState(false);

  const fetchEpisodes = useCallback(async (seasonNum: number) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/tmdb/tv/season?tvId=${tvShow.id}&season=${seasonNum}`);
      const data = await res.json();
      setEpisodes(data.episodes || []);
    } catch (err) {
      console.error('Failed to fetch episodes:', err);
      setEpisodes([]);
    } finally {
      setLoading(false);
    }
  }, [tvShow.id]);

  useEffect(() => {
    fetchEpisodes(selectedSeason);
  }, [selectedSeason, fetchEpisodes]);

  const currentSeason = validSeasons.find((s) => s.season_number === selectedSeason);

  return (
    <section className="mb-8 px-5 lg:px-8" id="season-episodes">
      {/* Season selector */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold tracking-tight">Episodes</h2>
        <div className="relative">
          <button
            onClick={() => setShowSeasonPicker(!showSeasonPicker)}
            className="tap-effect flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.08] text-sm font-medium cursor-pointer"
            id="season-selector"
          >
            Season {selectedSeason}
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showSeasonPicker ? 'rotate-180' : ''}`} />
          </button>

          <AnimatePresence>
            {showSeasonPicker && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-full mt-2 bg-card border border-white/[0.08] rounded-xl shadow-2xl z-20 overflow-hidden min-w-[160px] max-h-[300px] overflow-y-auto no-scrollbar"
              >
                {validSeasons.map((season) => (
                  <button
                    key={season.season_number}
                    onClick={() => {
                      setSelectedSeason(season.season_number);
                      setShowSeasonPicker(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 text-sm transition-colors cursor-pointer ${
                      selectedSeason === season.season_number
                        ? 'bg-primary/20 text-primary font-medium'
                        : 'text-foreground/80 hover:bg-white/[0.04]'
                    }`}
                  >
                    {season.name}
                    <span className="text-xs text-muted-foreground ml-2">
                      ({season.episode_count} ep)
                    </span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Episodes list */}
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex gap-3 animate-shimmer rounded-xl h-[80px]" />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {episodes.map((ep, i) => (
            <motion.div
              key={ep.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.03, 0.3) }}
              className="flex gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] group hover:bg-white/[0.04] transition-colors"
            >
              {/* Episode still */}
              <div className="relative w-[120px] sm:w-[140px] min-w-[120px] sm:min-w-[140px] aspect-video rounded-lg overflow-hidden bg-muted flex-shrink-0">
                {ep.still_path ? (
                  <Image
                    src={getStillUrl(ep.still_path, 'w300')}
                    alt={ep.name}
                    fill
                    className="object-cover"
                    sizes="140px"
                  />
                ) : (
                  <div className="w-full h-full bg-muted flex items-center justify-center">
                    <Play className="w-4 h-4 text-muted-foreground" />
                  </div>
                )}
                <div className="absolute bottom-1 left-1 bg-black/70 rounded px-1 py-0.5">
                  <span className="text-[10px] font-medium text-white/80">
                    E{ep.episode_number}
                  </span>
                </div>
              </div>

              {/* Episode info */}
              <div className="flex-1 min-w-0 py-0.5">
                <h4 className="text-[13px] font-medium line-clamp-1 mb-0.5">
                  {ep.name}
                </h4>
                {ep.runtime && (
                  <p className="text-[11px] text-muted-foreground mb-1">
                    {ep.runtime}m
                  </p>
                )}
                <p className="text-[11px] text-foreground/50 line-clamp-2 leading-relaxed">
                  {ep.overview || 'No description available.'}
                </p>
              </div>

              {/* Play button */}
              <div className="flex items-center flex-shrink-0">
                <WatchNowButton
                  id={tvShow.id}
                  title={tvShow.name}
                  posterPath={tvShow.poster_path}
                  backdropPath={tvShow.backdrop_path}
                  voteAverage={tvShow.vote_average}
                  releaseDate={tvShow.first_air_date}
                  mediaType="tv"
                  season={selectedSeason}
                  episode={ep.episode_number}
                  variant="compact"
                />
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
}
