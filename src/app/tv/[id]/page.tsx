/* eslint-disable react-hooks/error-boundaries */
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import {
  getTVDetails,
  getTVCredits,
  getTVVideos,
  getTVRecommendations,
} from '@/lib/tmdb';
import { CastList } from '@/components/movie/CastList';
import { TrailerSection } from '@/components/movie/TrailerSection';
import { TVCarousel } from '@/components/tv/TVCarousel';
import { TVHero } from '@/components/tv/TVHero';
import { SeasonEpisodes } from '@/components/tv/SeasonEpisodes';
import { MediaDetailsTabs } from '@/components/movie/MediaDetailsTabs';
import { WatchNowButton } from '@/components/movie/WatchNowButton';
import { MovieDetailsSkeleton } from '@/components/movie/Skeletons';
import { BackButton } from '@/components/layout/BackButton';
import { ScrollHandler } from '@/components/layout/ScrollHandler';
import type { Metadata } from 'next';

interface TVDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: TVDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const show = await getTVDetails(parseInt(id, 10));
    return {
      title: `${show.name} — Dohaflix`,
      description: show.overview?.slice(0, 160) || `Watch ${show.name} on Dohaflix`,
    };
  } catch {
    return { title: 'TV Show — Dohaflix' };
  }
}

async function TVDetailContent({ id }: { id: number }) {
  try {
    const [show, credits, videos, recommendations] = await Promise.all([
      getTVDetails(id),
      getTVCredits(id),
      getTVVideos(id),
      getTVRecommendations(id),
    ]);

    return (
      <>
        <TVHero show={show} />

        <div className="mt-8 max-w-4xl mx-auto px-5 sm:px-8">
          <MediaDetailsTabs
            overview={<SeasonEpisodes tvShow={show} />}
            cast={<CastList cast={credits.cast} />}
            videos={<TrailerSection videos={videos.results} />}
            similar={
              <div className="space-y-8 pb-10">
                {recommendations.results.length > 0 && (
                  <TVCarousel title="Recommended" shows={recommendations.results.slice(0, 15)} />
                )}
              </div>
            }
          />
        </div>
        <WatchNowButton
          id={show.id}
          title={show.name}
          posterPath={show.poster_path}
          backdropPath={show.backdrop_path}
          voteAverage={show.vote_average}
          releaseDate={show.first_air_date}
          mediaType="tv"
          season={1}
          episode={1}
          variant="fixed"
        />
      </>
    );
  } catch {
    notFound();
  }
}

export default async function TVDetailPage({ params }: TVDetailPageProps) {
  const { id } = await params;
  const tvId = parseInt(id, 10);
  if (isNaN(tvId)) notFound();

  return (
    <div id="tv-details-page" className="bg-background min-h-screen">
      <ScrollHandler />
      <div className="sticky top-0 z-50 pt-[env(safe-area-inset-top)] pointer-events-none">
        <div className="px-5 py-3 pointer-events-auto flex justify-start">
          <BackButton />
        </div>
      </div>
      <div className="-mt-16 sm:-mt-20">
        <Suspense fallback={<MovieDetailsSkeleton />}>
          <TVDetailContent id={tvId} />
        </Suspense>
      </div>
    </div>
  );
}
