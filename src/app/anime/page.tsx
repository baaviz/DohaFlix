import { Suspense } from 'react';
import {
  getTrendingAnime,
  getPopularAnime,
  getTopRatedAnime,
} from '@/lib/tmdb';
import { TVCarousel } from '@/components/tv/TVCarousel';
import { MovieCarouselSkeleton } from '@/components/movie/Skeletons';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Anime — Dohaflix',
  description: 'Discover trending, popular, and top rated anime series.',
};

export const revalidate = 1800;

async function AnimeContent() {
  const [trending, popular, topRated] = await Promise.all([
    getTrendingAnime(),
    getPopularAnime(),
    getTopRatedAnime(),
  ]);

  return (
    <>
      <TVCarousel title="Trending Anime" shows={trending.results.slice(0, 15)} size="lg" basePath="/tv" />
      <TVCarousel title="Popular Anime" shows={popular.results.slice(0, 15)} basePath="/tv" />
      <TVCarousel title="Top Rated Anime" shows={topRated.results.slice(0, 15)} basePath="/tv" />
    </>
  );
}

function AnimeSkeletons() {
  return (
    <>
      <MovieCarouselSkeleton title="Trending Anime" />
      <MovieCarouselSkeleton title="Popular Anime" />
      <MovieCarouselSkeleton title="Top Rated Anime" />
    </>
  );
}

export default function AnimePage() {
  return (
    <div id="anime-page" className="pt-[calc(env(safe-area-inset-top)+60px)]">
      <div className="pt-4">
        <Suspense fallback={<AnimeSkeletons />}>
          <AnimeContent />
        </Suspense>
      </div>
    </div>
  );
}
