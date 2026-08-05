import React from 'react';
import { motion } from 'framer-motion';
import { Sparkle } from 'lucide-react';

// Bold die-cut "sticker" accent badge — a gold-foil take on the punchy
// rotated corner stickers seen on playful food-brand sites — used to
// decorate photography and section headers.
export const StickerBadge = ({ text, rotate = -6, className = '' }) => {
  return (
    <motion.div
      initial={{ scale: 0, rotate: rotate * 3, opacity: 0 }}
      whileInView={{ scale: 1, rotate, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ type: 'spring', stiffness: 260, damping: 14 }}
      className={`sticker-badge inline-flex items-center justify-center z-20 select-none cursor-pointer ${className}`}
      style={{ '--sticker-rotate': `${rotate}deg` }}
    >
      <div className="flex items-center gap-1.5 px-4 py-2 rounded-full gold-gradient-bg border-[3px] border-[#F8F4EC] shadow-[0_5px_0_rgba(7,19,16,0.55),0_10px_22px_rgba(0,0,0,0.5)]">
        <Sparkle className="w-3 h-3 text-[#071310] fill-[#071310] shrink-0" />
        <span
          className="text-[10px] sm:text-[11px] font-display text-[#071310] uppercase tracking-[0.06em] whitespace-nowrap"
          style={{ WebkitTextFillColor: '#071310' }}
        >
          {text}
        </span>
      </div>
    </motion.div>
  );
};
