'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X } from 'lucide-react';
import type { TMDBVideo } from '@/types/tmdb';

interface TrailerSectionProps {
  videos: TMDBVideo[];
}

export function TrailerSection({ videos }: TrailerSectionProps) {
  const [activeVideo, setActiveVideo] = useState<TMDBVideo | null>(null);

  const trailers = videos
    .filter((v) => v.site === 'YouTube' && (v.type === 'Trailer' || v.type === 'Teaser'))
    .slice(0, 6);

  if (!trailers.length) return null;

  return (
    <section className="mb-8" id="trailer-section">
      <h2 className="text-lg font-bold tracking-tight px-5 mb-3">Videos</h2>

      <div className="flex gap-3 overflow-x-auto no-scrollbar px-5 fade-edge-right">
        {trailers.map((video, i) => (
          <motion.button
            key={video.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="tap-effect flex-shrink-0 w-[260px] group cursor-pointer"
            onClick={() => setActiveVideo(video)}
            id={`trailer-${video.id}`}
          >
            <div className="relative aspect-video rounded-xl overflow-hidden bg-muted">
              <Image
                src={`https://img.youtube.com/vi/${video.key}/mqdefault.jpg`}
                alt={video.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="260px"
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/20">
                  <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                </div>
              </div>
            </div>
            <p className="text-xs font-medium mt-2 line-clamp-1 text-left text-foreground/80">
              {video.name}
            </p>
          </motion.button>
        ))}
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
            onClick={() => setActiveVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-2xl aspect-video"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveVideo(null)}
                className="absolute -top-12 right-0 p-2 text-white/70 hover:text-white transition-colors"
                id="close-trailer"
              >
                <X className="w-6 h-6" />
              </button>
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo.key}?autoplay=1&rel=0`}
                allow="autoplay; encrypted-media; fullscreen"
                allowFullScreen
                className="w-full h-full rounded-xl"
                title={activeVideo.name}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
