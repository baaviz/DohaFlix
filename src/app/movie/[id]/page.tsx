/* eslint-disable react-hooks/error-boundaries */
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import {
  getMovieDetails,
  getMovieCredits,
  getMovieVideos,
  getSimilarMovies,
  getMovieRecommendations,
} from '@/lib/tmdb';
import { MovieHero } from '@/components/movie/MovieHero';
import { CastList } from '@/components/movie/CastList';
import { TrailerSection } from '@/components/movie/TrailerSection';
import { MovieCarousel } from '@/components/movie/MovieCarousel';
import { MediaDetailsTabs } from '@/components/movie/MediaDetailsTabs';
import { WatchNowButton } from '@/components/movie/WatchNowButton';
import { MovieDetailsSkeleton } from '@/components/movie/Skeletons';
import { BackButton } from '@/components/layout/BackButton';
import { ScrollHandler } from '@/components/layout/ScrollHandler';
import type { Metadata } from 'next';

interface MoviePageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: MoviePageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const movie = await getMovieDetails(parseInt(id, 10));
    return {
      title: `${movie.title} — Dohaflix`,
      description: movie.overview?.slice(0, 160) || `Discover ${movie.title} on Dohaflix`,
    };
  } catch {
    return { title: 'Movie — Dohaflix' };
  }
}

async function MovieContent({ id }: { id: number }) {
  try {
    const [movie, credits, videos, similar, recommendations] = await Promise.all([
      getMovieDetails(id),
      getMovieCredits(id),
      getMovieVideos(id),
      getSimilarMovies(id),
      getMovieRecommendations(id),
    ]);

    return (
      <>
        <MovieHero movie={movie} />

        <div className="mt-8 max-w-4xl mx-auto px-5 sm:px-8">
          <MediaDetailsTabs
            overview={
              <div className="pt-4 text-sm leading-relaxed text-foreground/80">
                {movie.overview}
              </div>
            }
            cast={<CastList cast={credits.cast} />}
            videos={<TrailerSection videos={videos.results} />}
            similar={
              <div className="space-y-8 pb-10">
                {similar.results.length > 0 && (
                  <MovieCarousel title="Similar Movies" movies={similar.results.slice(0, 15)} />
                )}
                {recommendations.results.length > 0 && (
                  <MovieCarousel title="Recommendations" movies={recommendations.results.slice(0, 15)} />
                )}
              </div>
            }
          />
        </div>
        <WatchNowButton
          id={movie.id}
          title={movie.title}
          posterPath={movie.poster_path}
          backdropPath={movie.backdrop_path}
          voteAverage={movie.vote_average}
          releaseDate={movie.release_date}
          mediaType="movie"
          variant="fixed"
        />
      </>
    );
  } catch {
    notFound();
  }
}

export default async function MoviePage({ params }: MoviePageProps) {
  const { id } = await params;
  const movieId = parseInt(id, 10);

  if (isNaN(movieId)) notFound();

  return (
    <div id="movie-details-page" className="bg-background min-h-screen">
      <ScrollHandler />
      {/* Floating back button */}
      <div className="sticky top-0 z-50 pt-[env(safe-area-inset-top)] pointer-events-none">
        <div className="px-5 py-3 pointer-events-auto flex justify-start">
          <BackButton />
        </div>
      </div>

      <div className="-mt-16 sm:-mt-20">
        <Suspense fallback={<MovieDetailsSkeleton />}>
          <MovieContent id={movieId} />
        </Suspense>
      </div>
    </div>
  );
}
