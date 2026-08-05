import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle, Calendar, ShieldCheck, Sparkles } from 'lucide-react';
import { reviewsList, reviewsStats } from '../../data/reviewsData';
import { ReservationForm } from '../reservation/ReservationForm';
import { LocationSection } from '../location/LocationSection';
import { FaqSection } from './FaqSection';
import { StickerBadge } from '../common/StickerBadge';

export const SceneLoungeBooking = ({ onReservationSuccess, setActiveTab }) => {
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);
  const currentReview = reviewsList[activeReviewIndex];

  const handlePrev = () => {
    setActiveReviewIndex(prev => (prev > 0 ? prev - 1 : reviewsList.length - 1));
  };

  const handleNext = () => {
    setActiveReviewIndex(prev => (prev < reviewsList.length - 1 ? prev + 1 : 0));
  };

  return (
    <div className="space-y-6 sm:space-y-8 py-0 max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
      {/* 1. SCENE V • VERIFIED GUEST VOICES SHOWCASE */}
      <section className="space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 border-b border-[#C9A86A]/20 pb-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] text-xs font-medium uppercase tracking-[0.25em]">
              <CheckCircle className="w-3.5 h-3.5" />
              Scene V • Verified Guest Voices
            </div>
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl gold-gradient-text leading-tight tracking-tight relative inline-block">
              What Our Guests Experience
              <StickerBadge text="5-Star Love" rotate={7} className="absolute -top-5 -right-6 sm:-right-20 hidden sm:inline-flex" />
            </h2>
            <p className="text-xs sm:text-sm text-[#F8F4EC]/85 max-w-lg font-light leading-relaxed">
              Real feedback from thousands of satisfied families, food bloggers, and local diners in Tirunelveli.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={handlePrev}
              className="w-11 h-11 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] flex items-center justify-center hover:bg-[#C9A86A] hover:text-[#071310] transition-colors"
              aria-label="Previous Review"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="w-11 h-11 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] flex items-center justify-center hover:bg-[#C9A86A] hover:text-[#071310] transition-colors"
              aria-label="Next Review"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Testimonial Feature Stage Card */}
        {currentReview && (
          <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-[#C9A86A]/30 relative overflow-hidden shadow-2xl space-y-6">
            <Quote className="w-32 h-32 text-[#C9A86A]/10 absolute -top-6 -left-6 pointer-events-none" />

            <div className="space-y-6 relative z-10 max-w-4xl mx-auto text-center">
              {/* Star Rating Bar */}
              <div className="flex items-center justify-center gap-1.5 text-[#C9A86A]">
                {Array.from({ length: currentReview.rating || 5 }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#C9A86A]" />
                ))}
              </div>

              {/* Large Editorial Quote */}
              <blockquote className="font-serif text-2xl sm:text-3xl font-normal text-[#F8F4EC] leading-relaxed italic">
                "{currentReview.reviewText}"
              </blockquote>

              {/* Reviewer Meta Details */}
              <div className="flex flex-col items-center gap-2 pt-2">
                <img
                  src={currentReview.avatar}
                  alt={currentReview.author}
                  className="w-14 h-14 rounded-full object-cover border-2 border-[#C9A86A] shadow-xl"
                />
                <h4 className="font-serif text-xl font-normal text-[#F8F4EC]">{currentReview.author}</h4>
                <span className="text-[11px] text-[#C9A86A] uppercase tracking-widest font-semibold">{currentReview.badge}</span>
                {currentReview.date && (
                  <span className="text-[10px] text-[#F8F4EC]/60 font-light">{currentReview.date}</span>
                )}
              </div>

              {/* Dishes Tried Pills */}
              {currentReview.dishesTried && (
                <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                  {currentReview.dishesTried.map((dishName, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full bg-[#102A22]/80 border border-[#C9A86A]/30 text-[11px] text-[#C9A86A]"
                    >
                      • {dishName}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </section>

      {/* 2. SCENE VI • LUXURY TABLE RESERVATION LOUNGE SUITE */}
      <section className="space-y-8" data-cursor-text="RESERVE">
        <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-[#C9A86A]/30 relative overflow-hidden shadow-2xl">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-3">
              <span className="px-4 py-1.5 rounded-full bg-[#102A22] text-[#C9A86A] text-xs font-medium uppercase tracking-[0.25em] border border-[#C9A86A]/40 inline-flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5" />
                Scene VI • Luxury Table Reservation Suite
              </span>
              <h2 className="font-display text-4xl sm:text-6xl gold-gradient-text leading-tight tracking-tight relative inline-block">
                Book Your Table at D'PARKZ
                <StickerBadge text="Reserve Now" rotate={-7} className="absolute -top-5 -right-6 sm:-right-16 hidden sm:inline-flex" />
              </h2>
              <p className="text-xs sm:text-base text-[#F8F4EC]/85 max-w-xl mx-auto font-light leading-relaxed">
                Guarantee your outdoor garden table under fairy lights or plush indoor AC seating with instant WhatsApp confirmation.
              </p>
            </div>

            {/* Embedded Reservation Form Component */}
            <ReservationForm onSuccessData={onReservationSuccess} />
          </div>
        </div>
      </section>

      {/* 3. SCENE VII • LOCATION & ARRIVAL HUB */}
      <section>
        <LocationSection />
      </section>

      {/* 4. SCENE VIII • FAQ GUIDANCE & INQUIRIES */}
      <section>
        <FaqSection />
      </section>
    </div>
  );
};
