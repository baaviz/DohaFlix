import { MovieCarouselSkeleton, HeroSkeleton } from '@/components/movie/Skeletons';

export default function HomeLoading() {
  return (
    <div>
      <div className="sticky top-0 z-40 glass border-b border-white/[0.06] pt-safe">
        <div className="flex items-center justify-between px-5 py-3">
          <div className="h-7 w-24 rounded animate-shimmer" />
          <div className="h-9 w-9 rounded-full animate-shimmer" />
        </div>
      </div>
      <div className="pt-4">
        <HeroSkeleton />
        <MovieCarouselSkeleton title="Now Playing" />
        <MovieCarouselSkeleton title="Trending Today" />
        <MovieCarouselSkeleton title="Popular" />
      </div>
    </div>
  );
}
