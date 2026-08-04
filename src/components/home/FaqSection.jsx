import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, Sparkles, Plus, Minus } from 'lucide-react';
import { faqItems } from '../../data/faqData';
import { StaggerText } from '../common/StaggerText';

export const FaqSection = () => {
  const [openIdx, setOpenIdx] = useState(0);

  const toggle = (idx) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-12 py-16">
      {/* Chapter Intro Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] text-xs font-medium uppercase tracking-[0.25em]">
          <HelpCircle className="w-3.5 h-3.5 text-[#C9A86A]" />
          Scene VIII • Guidance & Inquiries
        </div>

        <h2 className="font-serif text-5xl sm:text-7xl font-normal gold-gradient-text leading-tight">
          <StaggerText text="Everything You Need to Know" />
        </h2>

        <p className="text-xs sm:text-base text-[#F8F4EC]/80 font-light leading-relaxed">
          Have questions about dining reservations, garden seating, or party hosting at D'PARKZ? Find clear answers below.
        </p>
      </div>

      {/* Cinematic Accordion Cards List */}
      <div className="space-y-4">
        {faqItems.map((item, idx) => {
          const isOpen = openIdx === idx;
          const num = idx < 9 ? `0${idx + 1}` : `${idx + 1}`;

          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              data-cursor-text="ANSWER"
              className={`rounded-3xl border transition-all duration-500 overflow-hidden shadow-2xl relative ${
                isOpen
                  ? 'bg-[#102A22]/90 border-[#C9A86A] shadow-[0_0_30px_rgba(201,168,106,0.15)]'
                  : 'bg-[#102A22]/40 border-white/10 hover:border-[#C9A86A]/40 hover:bg-[#102A22]/60'
              }`}
            >
              {/* Left Cinematic Gold Bar Indicator when Open */}
              {isOpen && (
                <motion.div
                  layoutId="faqGoldBar"
                  className="absolute top-0 left-0 bottom-0 w-1.5 bg-gradient-to-b from-[#C9A86A] via-[#b38e4c] to-[#C9A86A]"
                />
              )}

              <button
                onClick={() => toggle(idx)}
                className="w-full p-6 sm:p-8 text-left flex items-center justify-between gap-6 focus:outline-none cursor-pointer group"
              >
                <div className="flex items-center gap-4 sm:gap-6 flex-1">
                  <span className={`font-serif text-xl sm:text-2xl font-bold transition-colors ${
                    isOpen ? 'text-[#C9A86A]' : 'text-white/40 group-hover:text-[#C9A86A]/70'
                  }`}>
                    {num}
                  </span>

                  <h3 className={`font-serif text-xl sm:text-2xl font-normal leading-snug transition-colors ${
                    isOpen ? 'gold-gradient-text' : 'text-[#F8F4EC] group-hover:text-white'
                  }`}>
                    {item.question}
                  </h3>
                </div>

                <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center transition-all shrink-0 ${
                  isOpen
                    ? 'bg-[#C9A86A] text-[#071310] border-[#C9A86A] rotate-180 shadow-lg shadow-[#C9A86A]/30'
                    : 'border-white/20 text-[#C9A86A] group-hover:border-[#C9A86A]/60'
                }`}>
                  <ChevronDown className="w-5 h-5 transition-transform" />
                </div>
              </button>

              {/* Expandable Cinematic Answer Block */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 sm:px-8 pb-8 pt-2 text-xs sm:text-base text-[#F8F4EC]/85 leading-relaxed font-light border-t border-white/10 pl-16 sm:pl-20 space-y-3">
                      <p>{item.answer}</p>
                      <div className="pt-2 flex items-center gap-2 text-[11px] text-[#C9A86A] font-semibold uppercase tracking-wider">
                        <Sparkles className="w-3.5 h-3.5" />
                        D'PARKZ Direct Advisory
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
