import React from 'react';
import { motion } from 'framer-motion';

export const ParallaxImage = ({ src, alt, className = "", height = "h-[480px]" }) => {
  return (
    <div className={`relative overflow-hidden rounded-3xl border border-[#C9A86A]/30 shadow-2xl ${height} ${className} group`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        initial={{ scale: 1.15 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="w-full h-full object-cover filter contrast-[1.08] brightness-90 group-hover:scale-105 transition-transform duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#071310] via-transparent to-transparent opacity-80" />
    </div>
  );
};
