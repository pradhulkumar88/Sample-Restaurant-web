import React from 'react';
import { Camera, Sparkles } from 'lucide-react';
import { GalleryGrid } from '../components/gallery/GalleryGrid';
import { StickerBadge } from '../components/common/StickerBadge';

export const GalleryPage = () => {
  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      {/* Header Title */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] text-xs font-medium">
          <Camera className="w-3.5 h-3.5 text-[#C9A86A]" />
          Visual Dining Showcase
        </div>
        <h1 className="font-display text-4xl sm:text-5xl gold-gradient-text relative inline-block">
          Experience D'PARKZ Atmosphere
          <StickerBadge text="Snapshots" rotate={7} className="absolute -top-5 -right-4 sm:-right-14 hidden sm:inline-flex" />
        </h1>
        <p className="text-xs text-[#F8F4EC]/80">
          Browse high definition moments of our fairy-lit garden, mouthwatering dishes, and party celebrations.
        </p>
      </div>

      <GalleryGrid />
    </div>
  );
};
