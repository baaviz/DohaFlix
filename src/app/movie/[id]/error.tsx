'use client';

import Link from 'next/link';
import { ArrowLeft, RotateCcw } from 'lucide-react';

export default function MovieError({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-8 text-center" id="movie-error">
      <div className="text-6xl mb-5">🎬</div>
      <h2 className="text-lg font-bold mb-2">Failed to load movie</h2>
      <p className="text-sm text-muted-foreground mb-6 max-w-[260px]">
        {error.message || 'Something went wrong while loading this movie.'}
      </p>
      <div className="flex gap-3">
        <Link
          href="/"
          className="tap-effect flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.08] text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Go Back
        </Link>
        <button
          onClick={reset}
          className="tap-effect flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          Retry
        </button>
      </div>
    </div>
  );
}
