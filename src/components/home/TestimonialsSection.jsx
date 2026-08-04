import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, CheckCircle, Quote } from 'lucide-react';
import { reviewsList, reviewsStats } from '../../data/reviewsData';

export const TestimonialsSection = ({ setActiveTab }) => {
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);

  const currentReview = reviewsList[activeReviewIndex];

  if (!currentReview) return null;

  const handlePrev = () => {
    setActiveReviewIndex(prev => (prev > 0 ? prev - 1 : reviewsList.length - 1));
  };

  const handleNext = () => {
    setActiveReviewIndex(prev => (prev < reviewsList.length - 1 ? prev + 1 : 0));
  };

  return (
    <section className="py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 border-b border-[#C9A86A]/20 pb-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] text-xs font-medium uppercase tracking-[0.2em]">
            <CheckCircle className="w-3.5 h-3.5" />
            Verified Guest Voices
          </div>
          <h2 className="font-serif text-4xl sm:text-6xl font-normal gold-gradient-text">
            Guest Testimonials
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handlePrev}
            className="w-11 h-11 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] flex items-center justify-center hover:bg-[#C9A86A] hover:text-[#071310] transition-colors"
            aria-label="Previous review"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            className="w-11 h-11 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] flex items-center justify-center hover:bg-[#C9A86A] hover:text-[#071310] transition-colors"
            aria-label="Next review"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Luxury Testimonial Stage */}
      <div className="glass-panel rounded-3xl p-8 sm:p-14 border border-[#C9A86A]/30 relative overflow-hidden shadow-2xl">
        <Quote className="w-24 h-24 text-[#C9A86A]/10 absolute -top-4 -left-4 pointer-events-none" />

        <AnimatePresence mode="wait">
          <motion.div
            key={currentReview.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            className="space-y-8 relative z-10 max-w-4xl mx-auto text-center"
          >
            {/* Stars */}
            <div className="flex items-center justify-center gap-1 text-[#C9A86A]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#C9A86A]" />
              ))}
            </div>

            {/* Testimonial Quote */}
            <blockquote className="font-serif text-2xl sm:text-4xl font-normal text-[#F8F4EC] leading-relaxed italic">
              "{currentReview.reviewText}"
            </blockquote>

            {/* Reviewer Details */}
            <div className="flex flex-col items-center gap-2 pt-4">
              <img
                src={currentReview.avatar}
                alt={currentReview.author}
                className="w-14 h-14 rounded-full object-cover border-2 border-[#C9A86A]"
              />
              <h4 className="font-serif text-xl font-semibold text-[#F8F4EC]">{currentReview.author}</h4>
              <span className="text-xs text-[#C9A86A] uppercase tracking-widest">{currentReview.badge}</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
