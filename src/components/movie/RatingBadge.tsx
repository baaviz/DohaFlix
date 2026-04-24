import { Star } from 'lucide-react';

interface RatingBadgeProps {
  rating: number;
  size?: 'sm' | 'md' | 'lg';
}

export function RatingBadge({ rating, size = 'md' }: RatingBadgeProps) {
  if (rating <= 0) return null;

  const sizeClasses = {
    sm: 'text-[10px] px-1.5 py-0.5 gap-0.5',
    md: 'text-xs px-2 py-1 gap-1',
    lg: 'text-sm px-2.5 py-1 gap-1',
  };

  const iconSize = {
    sm: 'w-2.5 h-2.5',
    md: 'w-3 h-3',
    lg: 'w-3.5 h-3.5',
  };

  return (
    <div
      className={`inline-flex items-center font-semibold rounded-md bg-amber-500/20 text-amber-400 ${sizeClasses[size]}`}
    >
      <Star className={`${iconSize[size]} fill-amber-400`} />
      {rating.toFixed(1)}
    </div>
  );
}
