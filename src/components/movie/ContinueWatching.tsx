/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Play, Clock } from 'lucide-react';
import { getPosterUrl, getBackdropUrl } from '@/lib/tmdb';
import type { WatchHistoryEntry } from '@/types/tmdb';
import { getWatchHistory } from '@/lib/local-storage';

function timeAgo(timestamp: number): string {
  const seconds = Math.floor((Date.now() - timestamp) / 1000);
  if (seconds < 60) return 'just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export function ContinueWatching() {
  const [history, setHistory] = useState<WatchHistoryEntry[]>([]);

  useEffect(() => {
    setHistory(getWatchHistory());

    const handleUpdate = () => setHistory(getWatchHistory());
    window.addEventListener('watch-history-updated', handleUpdate);
    return () => window.removeEventListener('watch-history-updated', handleUpdate);
  }, []);

  if (history.length === 0) return null;

  const recent = history.slice(0, 12);

  return (
    <section className="mb-8" id="continue-watching">
      <div className="flex items-center justify-between px-5 lg:px-8 mb-3">
        <h2 className="text-lg font-bold tracking-tight">Continue Watching</h2>
      </div>
      <div className="flex gap-3 overflow-x-auto no-scrollbar px-5 lg:px-8 scroll-snap-x fade-edge-right">
        {recent.map((entry, i) => {
          const href =
            entry.media_type === 'tv'
              ? `/tv/${entry.id}`
              : `/movie/${entry.id}`;

          const subtitle =
            entry.media_type === 'tv' && entry.season && entry.episode
              ? `S${entry.season}:E${entry.episode}`
              : undefined;

          return (
            <motion.div
              key={`${entry.media_type}-${entry.id}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.04, duration: 0.25 }}
              className="flex-shrink-0 w-[200px] sm:w-[240px]"
            >
              <Link href={href} className="tap-effect block group">
                <div className="relative aspect-video rounded-xl overflow-hidden bg-muted mb-2 ring-1 ring-white/[0.04]">
                  {entry.backdrop_path ? (
                    <Image
                      src={getBackdropUrl(entry.backdrop_path, 'w780')}
                      alt={entry.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="240px"
                    />
                  ) : (
                    <Image
                      src={getPosterUrl(entry.poster_path, 'w342')}
                      alt={entry.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="240px"
                    />
                  )}
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-10 h-10 rounded-full bg-primary/90 flex items-center justify-center">
                      <Play className="w-4 h-4 text-primary-foreground fill-current ml-0.5" />
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 flex items-center gap-1 bg-black/70 backdrop-blur-sm rounded-md px-1.5 py-0.5">
                    <Clock className="w-2.5 h-2.5 text-white/70" />
                    <span className="text-[10px] text-white/70 font-medium">
                      {timeAgo(entry.watchedAt)}
                    </span>
                  </div>
                  {subtitle && (
                    <div className="absolute top-2 left-2 bg-primary/90 rounded-md px-1.5 py-0.5 z-10">
                      <span className="text-[10px] text-primary-foreground font-semibold">
                        {subtitle}
                      </span>
                    </div>
                  )}

                  {/* Determinate Progress Bar */}
                  {entry.progressPercent !== undefined && (
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/20 z-10">
                      <div 
                        className="h-full bg-primary" 
                        style={{ width: `${Math.min(Math.max(entry.progressPercent, 5), 100)}%` }} 
                      />
                    </div>
                  )}
                </div>
                <h3 className="text-[13px] font-medium leading-tight line-clamp-1 text-foreground/90">
                  {entry.title}
                </h3>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
