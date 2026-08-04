import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle, MapPin, Phone, Mail, Navigation } from 'lucide-react';
import { reviewsList } from '../../data/reviewsData';
import { ReservationForm } from '../reservation/ReservationForm';
import { LocationSection } from '../location/LocationSection';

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
    <div className="space-y-32 py-24 max-w-7xl mx-auto px-4 sm:px-8">
      {/* 1. GUEST VOICES SHOWCASE */}
      <section className="space-y-10">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 border-b border-[#C9A86A]/20 pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] text-xs font-medium uppercase tracking-[0.2em]">
              <CheckCircle className="w-3.5 h-3.5" />
              Scene IV • Verified Guest Voices
            </div>
            <h2 className="font-serif text-4xl sm:text-6xl font-normal gold-gradient-text">
              Guest Testimonials
            </h2>
          </div>

          <div className="flex items-center gap-3">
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

        {currentReview && (
          <div className="glass-panel rounded-3xl p-8 sm:p-14 border border-[#C9A86A]/30 relative overflow-hidden shadow-2xl">
            <Quote className="w-28 h-28 text-[#C9A86A]/10 absolute -top-4 -left-4 pointer-events-none" />

            <div className="space-y-8 relative z-10 max-w-4xl mx-auto text-center">
              <div className="flex items-center justify-center gap-1 text-[#C9A86A]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#C9A86A]" />
                ))}
              </div>

              <blockquote className="font-serif text-2xl sm:text-4xl font-normal text-[#F8F4EC] leading-relaxed italic">
                "{currentReview.reviewText}"
              </blockquote>

              <div className="flex flex-col items-center gap-2 pt-4">
                <img
                  src={currentReview.avatar}
                  alt={currentReview.author}
                  className="w-14 h-14 rounded-full object-cover border-2 border-[#C9A86A]"
                />
                <h4 className="font-serif text-xl font-semibold text-[#F8F4EC]">{currentReview.author}</h4>
                <span className="text-xs text-[#C9A86A] uppercase tracking-widest">{currentReview.badge}</span>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 2. LUXURY RESERVATION LOUNGE */}
      <section>
        <div className="glass-panel rounded-3xl p-8 sm:p-14 border border-[#C9A86A]/30 relative overflow-hidden shadow-2xl">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="text-center space-y-3">
              <span className="px-4 py-1.5 rounded-full bg-[#102A22] text-[#C9A86A] text-xs font-medium uppercase tracking-[0.2em] border border-[#C9A86A]/30">
                Scene V • Luxury Table Reservation Suite
              </span>
              <h2 className="font-serif text-4xl sm:text-6xl font-normal gold-gradient-text">
                Book Your Table at D'PARKZ
              </h2>
              <p className="text-xs sm:text-sm text-[#F8F4EC]/80 font-light">
                Guarantee your garden outdoor table or indoor AC seating with instant WhatsApp confirmation.
              </p>
            </div>

            <ReservationForm onSuccessData={onReservationSuccess} />
          </div>
        </div>
      </section>

      {/* 3. LOCATION & ARRIVAL HUB */}
      <section>
        <LocationSection />
      </section>
    </div>
  );
};
