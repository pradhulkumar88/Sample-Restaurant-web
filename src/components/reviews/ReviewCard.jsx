import React from 'react';
import { Star, CheckCircle, Utensils } from 'lucide-react';

export const ReviewCard = ({ review }) => {
  return (
    <div className="glass-card rounded-2xl p-6 border border-white/10 flex flex-col justify-between space-y-4 hover:border-[#C9A86A]/40 transition-all">
      <div className="space-y-3">
        {/* Author Info Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <img
              src={review.avatar}
              alt={review.author}
              className="w-11 h-11 rounded-full object-cover border-2 border-[#C9A86A]/50 shadow-md"
            />
            <div>
              <div className="flex items-center gap-1.5">
                <h4 className="font-serif font-semibold text-base text-[#F8F4EC]">{review.author}</h4>
                <CheckCircle className="w-3.5 h-3.5 text-[#C9A86A] fill-[#C9A86A]/20" title="Verified Google Reviewer" />
              </div>
              <span className="text-[10px] text-[#C9A86A]/80 font-medium block">{review.badge}</span>
            </div>
          </div>

          <span className="text-[10px] text-[#F8F4EC]/50 font-mono">{review.date}</span>
        </div>

        {/* Stars */}
        <div className="flex items-center gap-1 text-[#C9A86A]">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${i < review.rating ? 'fill-[#C9A86A] text-[#C9A86A]' : 'text-slate-700'}`}
            />
          ))}
        </div>

        {/* Review Text */}
        <p className="text-xs text-[#F8F4EC]/85 leading-relaxed italic">
          "{review.reviewText}"
        </p>

        {/* User Attached Photo */}
        {review.photo && (
          <div className="rounded-xl overflow-hidden h-36 w-full bg-slate-900 border border-white/10 mt-2">
            <img
              src={review.photo}
              alt="Customer dining photo"
              loading="lazy"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        )}
      </div>

      {/* Dishes Tried Pills */}
      {review.dishesTried && (
        <div className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-1.5">
          <span className="text-[10px] text-slate-400 flex items-center gap-1">
            <Utensils className="w-3 h-3 text-amber-400" />
            Tried:
          </span>
          {review.dishesTried.map((dish, i) => (
            <span
              key={i}
              className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] text-emerald-300"
            >
              {dish}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};
