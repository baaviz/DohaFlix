'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

interface MediaDetailsTabsProps {
  overview: React.ReactNode;
  cast: React.ReactNode;
  videos: React.ReactNode;
  similar: React.ReactNode;
}

const TABS = ['Overview', 'Cast', 'Videos', 'Similar'] as const;
type Tab = typeof TABS[number];

export function MediaDetailsTabs({ overview, cast, videos, similar }: MediaDetailsTabsProps) {
  const [activeTab, setActiveTab] = useState<Tab>('Overview');

  return (
    <div className="w-full">
      {/* Sticky Tab Bar */}
      <div className="sticky top-[calc(env(safe-area-inset-top)+60px)] z-40 bg-background/90 backdrop-blur-xl border-b border-white/5 mb-6 -mx-5 px-5 sm:mx-0 sm:px-0 sm:top-[70px]">
        <div className="flex space-x-6 overflow-x-auto scrollbar-hide py-3">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="relative py-2 text-sm font-medium transition-colors tap-effect whitespace-nowrap"
              style={{
                color: activeTab === tab ? 'white' : 'oklch(var(--muted-foreground))',
              }}
            >
              {tab}
              {activeTab === tab && (
                <motion.div
                  layoutId="active-tab-indicator"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-white rounded-t-full"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.2 }}
        className="min-h-[300px]"
      >
        {activeTab === 'Overview' && overview}
        {activeTab === 'Cast' && cast}
        {activeTab === 'Videos' && videos}
        {activeTab === 'Similar' && similar}
      </motion.div>
    </div>
  );
}
