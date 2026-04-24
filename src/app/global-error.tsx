'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, RefreshCcw } from 'lucide-react';
import './globals.css';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Optionally log the error to an error reporting service
    console.error('Global App Error:', error);
  }, [error]);

  const handleRetry = () => {
    reset();
    window.location.reload();
  };

  return (
    <html lang="en">
      <body className="bg-background text-foreground min-h-[100dvh]">
        <div className="min-h-[100dvh] flex items-center justify-center p-5">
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
            
            <h2 className="text-2xl font-bold tracking-tight mb-2">Fatal Error</h2>
            <p className="text-sm text-foreground/70 mb-8 max-w-[280px] mx-auto leading-relaxed">
              Dohaflix encountered a systemic networking issue and failed to recover.
            </p>

            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={handleRetry}
              className="tap-effect w-full bg-white text-secondary-foreground hover:bg-white/90 font-semibold py-3.5 rounded-2xl flex items-center justify-center gap-2 transition-colors shadow-[0_0_15px_rgba(255,255,255,0.15)] cursor-pointer"
            >
              <RefreshCcw className="w-4 h-4" />
              Reload App
            </motion.button>
          </motion.div>
        </div>
      </body>
    </html>
  );
}
