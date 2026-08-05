import React from 'react';
import { motion } from 'framer-motion';

// Big circular "wax seal" sticker of the brand mark — the closing
// signature stamp for the final section, echoing the bold brand stickers
// seen on playful food-brand sites.
export const LogoSticker = ({ rotate = -6, className = '' }) => {
  return (
    <motion.div
      initial={{ scale: 0, rotate: rotate * 3, opacity: 0 }}
      whileInView={{ scale: 1, rotate, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ type: 'spring', stiffness: 200, damping: 14 }}
      className={`sticker-badge select-none cursor-pointer ${className}`}
      style={{ '--sticker-rotate': `${rotate}deg` }}
    >
      <div className="relative">
        <img
          src="/images/logo.jpg"
          alt="D'PARKZ Seal"
          className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-[4px] border-[#F8F4EC] shadow-[0_10px_28px_rgba(0,0,0,0.55)]"
        />
        <div
          className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 rounded-full gold-gradient-bg border-2 border-[#F8F4EC] shadow-lg"
          style={{ WebkitTextFillColor: '#071310' }}
        >
          <span className="text-[9px] font-display text-[#071310] uppercase tracking-[0.06em]">
            Est. Tirunelveli
          </span>
        </div>
      </div>
    </motion.div>
  );
};
