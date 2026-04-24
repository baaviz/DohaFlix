import { MovieDetailsSkeleton } from '@/components/movie/Skeletons';

export default function TVDetailLoading() {
  return (
    <div>
      <div className="sticky top-0 z-50 pt-safe">
        <div className="px-4 py-2">
          <div className="w-9 h-9 rounded-full animate-shimmer" />
        </div>
      </div>
      <div className="-mt-14">
        <MovieDetailsSkeleton />
      </div>
    </div>
  );
}
