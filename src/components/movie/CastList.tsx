'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { getProfileUrl } from '@/lib/tmdb';
import type { TMDBCastMember } from '@/types/tmdb';

interface CastListProps {
  cast: TMDBCastMember[];
}

export function CastList({ cast }: CastListProps) {
  if (!cast?.length) return null;

  const displayCast = cast.slice(0, 20);

  return (
    <section className="mb-8" id="cast-section">
      <h2 className="text-lg font-bold tracking-tight px-5 mb-3">Cast</h2>
      <div className="flex gap-3 overflow-x-auto no-scrollbar px-5 fade-edge-right">
        {displayCast.map((member, i) => (
          <motion.div
            key={member.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.03, duration: 0.25 }}
            className="flex-shrink-0 w-[72px] text-center"
          >
            <div className="relative w-[64px] h-[64px] mx-auto rounded-full overflow-hidden bg-muted mb-1.5 border-2 border-white/[0.06]">
              <Image
                src={getProfileUrl(member.profile_path, 'w185')}
                alt={member.name}
                fill
                className="object-cover"
                sizes="64px"
              />
            </div>
            <p className="text-[11px] font-medium leading-tight line-clamp-2">
              {member.name}
            </p>
            <p className="text-[10px] text-muted-foreground leading-tight line-clamp-1 mt-0.5">
              {member.character}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
