import React, { useState } from 'react';
import { Star, MessageSquare, Plus } from 'lucide-react';
import { RatingOverview } from '../components/reviews/RatingOverview';
import { ReviewCard } from '../components/reviews/ReviewCard';
import { reviewsList } from '../data/reviewsData';
import { StickerBadge } from '../components/common/StickerBadge';

export const ReviewsPage = () => {
  const [filterRating, setFilterRating] = useState('all');
  const [displayCount, setDisplayCount] = useState(6);

  const filteredReviews = filterRating === 'all'
    ? reviewsList
    : reviewsList.filter(r => r.rating === parseInt(filterRating, 10));

  const visibleReviews = filteredReviews.slice(0, displayCount);

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      {/* Header Title */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] text-xs font-medium">
          <MessageSquare className="w-3.5 h-3.5 text-[#C9A86A]" />
          Verified Google Reviews
        </div>
        <h1 className="font-display text-4xl sm:text-5xl gold-gradient-text relative inline-block">
          What Our Guests Say
          <StickerBadge text="Verified" rotate={7} className="absolute -top-5 -right-4 sm:-right-14 hidden sm:inline-flex" />
        </h1>
        <p className="text-xs text-[#F8F4EC]/80">
          Real feedback from thousands of satisfied families, food bloggers, and local diners in Tirunelveli.
        </p>
      </div>

      <RatingOverview />

      {/* Filter Tabs */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <span className="text-xs text-[#F8F4EC]/70 font-medium">
          Customer Reviews ({filteredReviews.length})
        </span>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setFilterRating('all')}
            className={`px-3.5 py-1 rounded-full text-xs font-medium border ${
              filterRating === 'all' ? 'bg-[#C9A86A] text-[#071310] border-[#C9A86A] font-bold' : 'bg-[#102A22]/50 border-white/10 text-[#F8F4EC]/80'
            }`}
          >
            All Ratings
          </button>
          <button
            onClick={() => setFilterRating('5')}
            className={`px-3.5 py-1 rounded-full text-xs font-medium border flex items-center gap-1 ${
              filterRating === '5' ? 'bg-[#C9A86A] text-[#071310] border-[#C9A86A] font-bold' : 'bg-[#102A22]/50 border-white/10 text-[#F8F4EC]/80'
            }`}
          >
            5 <Star className="w-3 h-3 fill-current" /> Only
          </button>
        </div>
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleReviews.map(rev => (
          <ReviewCard key={rev.id} review={rev} />
        ))}
      </div>

      {/* Load More Button */}
      {displayCount < filteredReviews.length && (
        <div className="text-center pt-6">
          <button
            onClick={() => setDisplayCount(prev => prev + 3)}
            className="px-8 py-3.5 rounded-full forest-button text-xs font-semibold uppercase tracking-[0.15em] inline-flex items-center gap-2"
          >
            <Plus className="w-4 h-4 text-[#C9A86A]" />
            Load More Customer Reviews
          </button>
        </div>
      )}
    </div>
  );
};
