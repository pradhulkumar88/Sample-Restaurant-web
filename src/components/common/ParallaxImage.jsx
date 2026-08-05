import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

// Playful cursor-proximity tilt: the photo leans gently toward the mouse,
// mirroring the hover reactions seen on cravburgers.shop.
export const ParallaxImage = ({ src, alt, className = "", height = "h-[480px]" }) => {
  const wrapperRef = useRef(null);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 200, damping: 20 });
  const rotateY = useSpring(rawRotateY, { stiffness: 200, damping: 20 });
  const scale = useSpring(1, { stiffness: 200, damping: 20 });

  const handleMouseMove = (e) => {
    const rect = wrapperRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateY.set(px * 10);
    rawRotateX.set(py * -10);
    scale.set(1.04);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    scale.set(1);
  };

  return (
    <div
      ref={wrapperRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1000 }}
      className={`relative overflow-hidden rounded-3xl border border-[#C9A86A]/30 shadow-2xl ${height} ${className} group`}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        initial={{ scale: 1.15 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        style={{ rotateX, rotateY, scale }}
        className="w-full h-full object-cover filter contrast-[1.08] brightness-90"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#071310] via-transparent to-transparent opacity-80" />
    </div>
  );
};
