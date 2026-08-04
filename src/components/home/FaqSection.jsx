import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Sparkles } from 'lucide-react';
import { faqItems } from '../../data/faqData';

export const FaqSection = () => {
  const [openIdx, setOpenIdx] = useState(0);

  const toggle = (idx) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] text-xs font-medium">
          <HelpCircle className="w-3.5 h-3.5 text-[#C9A86A]" />
          Frequently Asked Questions
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl font-normal gold-gradient-text">
          Everything You Need to Know
        </h2>
        <p className="text-xs text-[#F8F4EC]/80 max-w-lg mx-auto">
          Have questions about dining reservations, garden seating, or party hosting at D'PARKZ? Find clear answers below.
        </p>
      </div>

      <div className="space-y-3">
        {faqItems.map((item, idx) => {
          const isOpen = openIdx === idx;

          return (
            <div
              key={idx}
              className={`glass-card rounded-2xl border transition-all overflow-hidden ${
                isOpen ? 'border-[#C9A86A]/50 bg-[#102A22]/70 shadow-lg' : 'border-white/10 hover:border-white/20'
              }`}
            >
              <button
                onClick={() => toggle(idx)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 font-serif text-base sm:text-lg font-semibold text-[#F8F4EC] focus:outline-none"
              >
                <span className={isOpen ? 'gold-gradient-text' : ''}>{item.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-[#C9A86A] shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-5 text-xs text-[#F8F4EC]/80 leading-relaxed border-t border-white/5 pt-3 animate-in fade-in duration-300">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
