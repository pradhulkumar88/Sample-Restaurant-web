import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, Sparkles, MessageCircle } from 'lucide-react';
import { faqItems } from '../../data/faqData';
import { StickerBadge } from '../common/StickerBadge';

export const FaqSection = () => {
  const [openIdx, setOpenIdx] = useState(0);

  const toggle = (idx) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pt-4 pb-2">
      {/* Pretty Centered Chapter Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] text-xs font-medium uppercase tracking-[0.25em]">
          <HelpCircle className="w-3.5 h-3.5 text-[#C9A86A]" />
          Scene VIII • Guidance & Inquiries
        </div>

        <h2 className="font-display text-4xl sm:text-6xl gold-gradient-text leading-tight tracking-tight relative inline-block">
          Everything You Need to Know
          <StickerBadge text="Quick Answers" rotate={-6} className="absolute -top-5 -right-8 sm:-right-20 hidden sm:inline-flex" />
        </h2>

        <p className="text-xs sm:text-sm text-[#F8F4EC]/80 font-light leading-relaxed">
          Have questions about dining reservations, garden seating, or party hosting at D'PARKZ? Find clear answers below.
        </p>
      </div>

      {/* Pretty Accordion Cards List */}
      <div className="space-y-4">
        {faqItems.map((item, idx) => {
          const isOpen = openIdx === idx;
          const num = idx < 9 ? `0${idx + 1}` : `${idx + 1}`;

          return (
            <div
              key={idx}
              data-cursor-text="ANSWER"
              className={`rounded-2xl border transition-all duration-300 overflow-hidden shadow-xl ${
                isOpen
                  ? 'bg-[#102A22]/90 border-[#C9A86A] shadow-[0_0_25px_rgba(201,168,106,0.15)]'
                  : 'bg-[#102A22]/40 border-white/10 hover:border-[#C9A86A]/40 hover:bg-[#102A22]/60'
              }`}
            >
              <button
                onClick={() => toggle(idx)}
                className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer group"
              >
                <div className="flex items-center gap-4 sm:gap-5 flex-1">
                  <span className={`font-serif text-lg sm:text-xl font-bold transition-colors ${
                    isOpen ? 'text-[#C9A86A]' : 'text-white/40 group-hover:text-[#C9A86A]/70'
                  }`}>
                    {num}
                  </span>

                  <h3 className={`font-display text-lg sm:text-xl leading-snug transition-colors ${
                    isOpen ? 'gold-gradient-text' : 'text-[#F8F4EC] group-hover:text-white'
                  }`}>
                    {item.question}
                  </h3>
                </div>

                <div className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all shrink-0 ${
                  isOpen
                    ? 'bg-[#C9A86A] text-[#071310] border-[#C9A86A] rotate-180 shadow-md'
                    : 'border-white/20 text-[#C9A86A] group-hover:border-[#C9A86A]/60'
                }`}>
                  <ChevronDown className="w-4 h-4 transition-transform" />
                </div>
              </button>

              {/* Expandable Pretty Answer Block */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 sm:px-6 pb-6 pt-2 text-xs sm:text-sm text-[#F8F4EC]/85 leading-relaxed font-light border-t border-white/10 pl-14 sm:pl-16 space-y-3">
                      <p>{item.answer}</p>
                      <div className="pt-2 flex items-center gap-2 text-[11px] text-[#C9A86A] font-semibold uppercase tracking-wider">
                        <Sparkles className="w-3.5 h-3.5" />
                        D'PARKZ Direct Advisory
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
};
