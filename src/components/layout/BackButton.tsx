'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { useUIStore } from '@/store/useUIStore';

export function BackButton() {
  const router = useRouter();
  const { isPlayerOpen } = useUIStore();

  if (isPlayerOpen) return null;

  return (
    <button
      onClick={() => router.back()}
      className="tap-effect inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/40 backdrop-blur-xl border border-white/[0.08] hover:bg-black/60 transition-colors shadow-lg cursor-pointer"
      id="back-button"
      aria-label="Go back"
    >
      <ArrowLeft className="w-5 h-5 text-white" />
    </button>
  );
}
