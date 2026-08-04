import React from 'react';
import { Star, CheckCircle, ExternalLink } from 'lucide-react';
import { reviewsStats } from '../../data/reviewsData';

export const RatingOverview = () => {
  return (
    <div className="glass-card rounded-3xl p-6 sm:p-8 border border-[#C9A86A]/20 mb-10">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
        {/* Left Column: Big Average Rating Counter */}
        <div className="text-center lg:text-left space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] text-xs font-medium">
            <CheckCircle className="w-3.5 h-3.5 text-[#C9A86A]" />
            Verified Google Reviews
          </div>

          <div className="flex items-baseline justify-center lg:justify-start gap-3 pt-2">
            <span className="font-serif text-5xl sm:text-6xl font-bold gold-gradient-text">
              {reviewsStats.averageRating}
            </span>
            <div>
              <div className="flex items-center text-[#C9A86A] gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#C9A86A]" />
                ))}
              </div>
              <span className="text-xs text-[#F8F4EC]/60 block mt-1">out of 5.0 stars</span>
            </div>
          </div>

          <p className="text-xs text-[#F8F4EC]/80">
            Based on <strong className="text-white font-mono">{reviewsStats.totalReviews.toLocaleString()}</strong> verified Google customer ratings.
          </p>

          <div className="pt-2">
            <a
              href={reviewsStats.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#C9A86A] hover:underline underline-offset-4"
            >
              View D'PARKZ on Google Maps <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Middle Column: Star Breakdown Bars */}
        <div className="space-y-2.5">
          {reviewsStats.breakdown.map((row) => (
            <div key={row.stars} className="flex items-center gap-3 text-xs">
              <span className="w-10 font-bold text-[#F8F4EC]/80 text-right flex items-center justify-end gap-1">
                {row.stars} <Star className="w-3 h-3 fill-[#C9A86A] text-[#C9A86A]" />
              </span>

              <div className="flex-1 h-2.5 bg-[#071310] rounded-full overflow-hidden border border-white/5">
                <div
                  className="h-full gold-gradient-bg rounded-full transition-all duration-1000"
                  style={{ width: `${row.percentage}%` }}
                />
              </div>

              <span className="w-12 font-mono text-[#F8F4EC]/60 text-right">{row.percentage}%</span>
            </div>
          ))}
        </div>

        {/* Right Column: Key Highlights */}
        <div className="bg-[#071310] border border-white/10 rounded-2xl p-5 space-y-3 text-xs">
          <h4 className="font-serif text-[#C9A86A] font-bold uppercase tracking-wider text-xs border-b border-white/10 pb-2">
            Dining Excellence Highlights
          </h4>
          <div className="space-y-2 text-[#F8F4EC]/85">
            <div className="flex justify-between">
              <span>Food Quality & Spice:</span>
              <strong className="text-[#C9A86A] font-mono">4.9 / 5.0</strong>
            </div>
            <div className="flex justify-between">
              <span>Garden Ambience & Lighting:</span>
              <strong className="text-[#C9A86A] font-mono">5.0 / 5.0</strong>
            </div>
            <div className="flex justify-between">
              <span>Staff Hospitality:</span>
              <strong className="text-[#C9A86A] font-mono">4.8 / 5.0</strong>
            </div>
            <div className="flex justify-between">
              <span>Parking & Accessibility:</span>
              <strong className="text-[#C9A86A] font-mono">4.9 / 5.0</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
