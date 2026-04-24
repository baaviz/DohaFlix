export function MovieCardSkeleton({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const widthClass = size === 'sm' ? 'w-[120px]' : size === 'md' ? 'w-[150px]' : 'w-[170px]';

  return (
    <div className={`${widthClass} flex-shrink-0`}>
      <div className="aspect-[2/3] rounded-xl animate-shimmer mb-2" />
      <div className="h-3 w-4/5 rounded animate-shimmer mb-1" />
      <div className="h-2.5 w-1/3 rounded animate-shimmer" />
    </div>
  );
}

export function MovieCarouselSkeleton({ title }: { title: string }) {
  return (
    <section className="mb-8">
      <div className="px-5 mb-3">
        <h2 className="text-lg font-bold tracking-tight">{title}</h2>
      </div>
      <div className="flex gap-3 overflow-hidden px-5">
        {Array.from({ length: 5 }).map((_, i) => (
          <MovieCardSkeleton key={i} />
        ))}
      </div>
    </section>
  );
}

export function MovieGridSkeleton() {
  return (
    <div className="grid grid-cols-3 gap-3 px-5">
      {Array.from({ length: 9 }).map((_, i) => (
        <MovieCardSkeleton key={i} size="sm" />
      ))}
    </div>
  );
}

export function MovieDetailsSkeleton() {
  return (
    <div>
      {/* Backdrop skeleton */}
      <div className="w-full aspect-[16/10] animate-shimmer" />

      {/* Content skeleton */}
      <div className="relative -mt-32 px-5 z-10">
        <div className="flex gap-4">
          <div className="w-[120px] min-w-[120px] aspect-[2/3] rounded-xl animate-shimmer" />
          <div className="flex-1 pt-8">
            <div className="h-6 w-3/4 rounded animate-shimmer mb-3" />
            <div className="h-4 w-1/2 rounded animate-shimmer mb-3" />
            <div className="flex gap-2">
              <div className="h-5 w-16 rounded-full animate-shimmer" />
              <div className="h-5 w-16 rounded-full animate-shimmer" />
            </div>
          </div>
        </div>

        <div className="mt-8 space-y-3">
          <div className="h-4 w-full rounded animate-shimmer" />
          <div className="h-4 w-full rounded animate-shimmer" />
          <div className="h-4 w-3/4 rounded animate-shimmer" />
        </div>
      </div>
    </div>
  );
}

export function HeroSkeleton() {
  return (
    <div className="relative mx-5 mb-8">
      <div className="aspect-[16/9] rounded-2xl animate-shimmer" />
    </div>
  );
}
