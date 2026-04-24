'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { AlertTriangle, RefreshCcw } from 'lucide-react';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();

  useEffect(() => {
    // Optionally log the error to an error reporting service
    console.error('App Error:', error);
  }, [error]);

  const handleRetry = () => {
    reset();
    router.refresh(); // Recommended by user to force server data refetch
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-5">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="max-w-md w-full bg-surface-elevated border border-white/10 rounded-3xl p-8 text-center shadow-2xl relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-rose-500/10 via-transparent to-transparent pointer-events-none" />
        
        <div className="w-16 h-16 rounded-full bg-rose-500/20 flex flex-shrink-0 items-center justify-center mx-auto mb-6">
          <AlertTriangle className="w-8 h-8 text-rose-500" />
        </div>
        
        <h2 className="text-2xl font-bold tracking-tight mb-2">Something went wrong</h2>
        <p className="text-sm text-foreground/70 mb-8 max-w-[280px] mx-auto leading-relaxed">
          We encountered a connection issue while fetching the cinema data.
        </p>

        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={handleRetry}
          className="tap-effect w-full bg-white text-secondary-foreground hover:bg-white/90 font-semibold py-3.5 rounded-2xl flex items-center justify-center gap-2 transition-colors shadow-[0_0_15px_rgba(255,255,255,0.15)] cursor-pointer"
        >
          <RefreshCcw className="w-4 h-4" />
          Tap to Retry
        </motion.button>
      </motion.div>
    </div>
  );
}
