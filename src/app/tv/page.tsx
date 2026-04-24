import { Suspense } from 'react';
import {
  getTrendingTV,
  getPopularTV,
  getTopRatedTV,
  getAiringTodayTV,
} from '@/lib/tmdb';
import { TVCarousel } from '@/components/tv/TVCarousel';
import { MovieCarouselSkeleton } from '@/components/movie/Skeletons';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'TV Series — Dohaflix',
  description: 'Discover trending, popular, and top rated TV series.',
};

export const revalidate = 1800;

async function TVContent() {
  const [trending, popular, topRated, airingToday] = await Promise.all([
    getTrendingTV('day'),
    getPopularTV(),
    getTopRatedTV(),
    getAiringTodayTV(),
  ]);

  return (
    <>
      <TVCarousel title="Trending Series" shows={trending.results.slice(0, 15)} size="lg" />
      <TVCarousel title="Airing Today" shows={airingToday.results.slice(0, 15)} />
      <TVCarousel title="Popular Series" shows={popular.results.slice(0, 15)} />
      <TVCarousel title="Top Rated Series" shows={topRated.results.slice(0, 15)} />
    </>
  );
}

function TVSkeletons() {
  return (
    <>
      <MovieCarouselSkeleton title="Trending Series" />
      <MovieCarouselSkeleton title="Airing Today" />
      <MovieCarouselSkeleton title="Popular Series" />
      <MovieCarouselSkeleton title="Top Rated Series" />
    </>
  );
}

export default function TVPage() {
  return (
    <div id="tv-page" className="pt-[calc(env(safe-area-inset-top)+60px)]">
      <div className="pt-4">
        <Suspense fallback={<TVSkeletons />}>
          <TVContent />
        </Suspense>
      </div>
    </div>
  );
}
