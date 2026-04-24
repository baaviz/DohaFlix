'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Trash2, Star, Film, Tv } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useFavorites } from '@/hooks/useFavorites';
import { getPosterUrl } from '@/lib/tmdb';

export default function FavoritesPage() {
  const { favorites, toggleFavorite } = useFavorites();

  return (
    <div id="favorites-page" className="pt-[calc(env(safe-area-inset-top)+60px)]">
      <div className="pt-4 pb-8 px-5 lg:px-8">
        <AnimatePresence mode="popLayout">
          {favorites.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center pt-24 text-center"
            >
              <div className="w-20 h-20 rounded-3xl bg-red-500/10 flex items-center justify-center mb-5">
                <Heart className="w-9 h-9 text-red-400/60" />
              </div>
              <h2 className="text-lg font-bold mb-2">No favorites yet</h2>
              <p className="text-sm text-muted-foreground max-w-[240px] mb-6">
                Browse movies and series, then tap the heart icon to save them here
              </p>
              <Link
                href="/"
                className="tap-effect px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium"
              >
                Browse Content
              </Link>
            </motion.div>
          ) : (
            <div className="space-y-3">
              {favorites.map((item, i) => {
                const href = item.media_type === 'tv' ? `/tv/${item.id}` : `/movie/${item.id}`;
                const TypeIcon = item.media_type === 'tv' ? Tv : Film;

                return (
                  <motion.div
                    key={`${item.media_type}-${item.id}`}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20, height: 0, marginBottom: 0 }}
                    transition={{ delay: i * 0.03, duration: 0.25 }}
                  >
                    <div className="flex gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] group hover:bg-white/[0.04] transition-colors">
                      <Link href={href} className="tap-effect flex-shrink-0">
                        <div className="relative w-[60px] aspect-[2/3] rounded-lg overflow-hidden bg-muted">
                          <Image
                            src={getPosterUrl(item.poster_path, 'w185')}
                            alt={item.title}
                            fill
                            className="object-cover"
                            sizes="60px"
                          />
                        </div>
                      </Link>

                      <Link href={href} className="flex-1 min-w-0 py-1">
                        <div className="flex items-center gap-1.5 mb-1">
                          <TypeIcon className="w-3 h-3 text-muted-foreground flex-shrink-0" />
                          <span className="text-[10px] text-muted-foreground uppercase font-medium">
                            {item.media_type}
                          </span>
                        </div>
                        <h3 className="text-sm font-semibold leading-tight line-clamp-2 mb-1">
                          {item.title}
                        </h3>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          {item.release_date && (
                            <span>{item.release_date.split('-')[0]}</span>
                          )}
                          {item.vote_average > 0 && (
                            <span className="flex items-center gap-0.5 text-amber-400">
                              <Star className="w-3 h-3 fill-amber-400" />
                              {item.vote_average.toFixed(1)}
                            </span>
                          )}
                        </div>
                      </Link>

                      <button
                        onClick={() => toggleFavorite(item)}
                        className="tap-effect self-center p-2 rounded-full hover:bg-red-500/10 text-muted-foreground hover:text-red-400 transition-colors cursor-pointer"
                        aria-label={`Remove ${item.title} from favorites`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
