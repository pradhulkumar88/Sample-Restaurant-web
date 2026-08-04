import React from 'react';
import { motion } from 'framer-motion';

export const TextMarquee = ({ text = "D'PARKZ • GARDEN & FINE DINING • SEERAGA SAMBA DUM BIRYANI • FAIRY LIGHT CANOPY •", speed = 25 }) => {
  return (
    <div className="overflow-hidden py-8 bg-[#102A22]/30 border-y border-[#C9A86A]/20 backdrop-blur-md select-none my-12">
      <motion.div
        className="flex whitespace-nowrap gap-8 text-4xl sm:text-6xl lg:text-7xl font-serif text-[#C9A86A]/30 uppercase tracking-[0.2em] font-normal"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: speed, ease: 'linear', repeat: Infinity }}
      >
        <span>{text}</span>
        <span>{text}</span>
        <span>{text}</span>
        <span>{text}</span>
      </motion.div>
    </div>
  );
};
