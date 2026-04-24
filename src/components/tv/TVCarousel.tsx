'use client';

import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { TVCard } from './TVCard';
import type { TMDBTVShow } from '@/types/tmdb';

interface TVCarouselProps {
  title: string;
  shows: TMDBTVShow[];
  viewAllHref?: string;
  size?: 'sm' | 'md' | 'lg';
  basePath?: string;
}

export function TVCarousel({
  title,
  shows,
  viewAllHref,
  size = 'md',
  basePath = '/tv',
}: TVCarouselProps) {
  if (!shows?.length) return null;

  return (
    <section className="mb-8" id={`section-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex items-center justify-between px-5 lg:px-8 mb-3">
        <h2 className="text-lg font-bold tracking-tight">{title}</h2>
        {viewAllHref && (
          <Link
            href={viewAllHref}
            className="tap-effect flex items-center gap-0.5 text-xs font-medium text-primary"
          >
            See All <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>
      <div className="flex gap-3 overflow-x-auto no-scrollbar px-5 lg:px-8 scroll-snap-x fade-edge-right">
        {shows.map((show, i) => (
          <TVCard key={show.id} show={show} index={i} size={size} basePath={basePath} />
        ))}
      </div>
    </section>
  );
}
