import { Suspense } from 'react';
import {
  getTrendingMovies,
  getPopularMovies,
  getTopRatedMovies,
  getUpcomingMovies,
  getNowPlayingMovies,
} from '@/lib/tmdb';
import { FeaturedHero } from '@/components/movie/FeaturedHero';
import { MovieCarousel } from '@/components/movie/MovieCarousel';
import { ContinueWatching } from '@/components/movie/ContinueWatching';
import { MovieCarouselSkeleton, HeroSkeleton } from '@/components/movie/Skeletons';

export const revalidate = 1800;

async function HomeContent() {
  const [trending, popular, topRated, upcoming, nowPlaying] = await Promise.all([
    getTrendingMovies('day'),
    getPopularMovies(),
    getTopRatedMovies(),
    getUpcomingMovies(),
    getNowPlayingMovies(),
  ]);

  return (
    <>
      {/* Featured Hero */}
      <FeaturedHero movies={trending.results} />

      {/* Continue Watching (client-side localStorage) */}
      <ContinueWatching />

      {/* Now Playing */}
      <MovieCarousel
        title="Now Playing"
        movies={nowPlaying.results.slice(0, 15)}
        size="lg"
      />

      {/* Trending */}
      <MovieCarousel
        title="Trending Today"
        movies={trending.results.slice(5, 20)}
      />

      {/* Popular */}
      <MovieCarousel
        title="Popular"
        movies={popular.results.slice(0, 15)}
      />

      {/* Top Rated */}
      <MovieCarousel
        title="Top Rated"
        movies={topRated.results.slice(0, 15)}
      />

      {/* Upcoming */}
      <MovieCarousel
        title="Coming Soon"
        movies={upcoming.results.slice(0, 15)}
      />
    </>
  );
}

function HomeSkeletons() {
  return (
    <>
      <HeroSkeleton />
      <MovieCarouselSkeleton title="Now Playing" />
      <MovieCarouselSkeleton title="Trending Today" />
      <MovieCarouselSkeleton title="Popular" />
      <MovieCarouselSkeleton title="Top Rated" />
    </>
  );
}

export default function HomePage() {
  return (
    <div id="home-page" className="pt-[calc(env(safe-area-inset-top)+60px)]">
      {/* Content */}
      <div className="pt-2">
        <Suspense fallback={<HomeSkeletons />}>
          <HomeContent />
        </Suspense>
      </div>
    </div>
  );
}
