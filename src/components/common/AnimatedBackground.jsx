import React from 'react';
import { motion } from 'framer-motion';

export const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Deep Forest Gradient Base */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#071310] via-[#0b241e] to-[#071310]" />

      {/* Floating Animated Radial Gold Orb 1 (Top Left) */}
      <motion.div
        animate={{
          x: [0, 40, 0],
          y: [0, -50, 0],
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.3, 0.15]
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
        className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(201,168,106,0.25)_0%,transparent_70%)] blur-3xl"
      />

      {/* Floating Animated Emerald Orb 2 (Middle Right) */}
      <motion.div
        animate={{
          x: [0, -60, 0],
          y: [0, 60, 0],
          scale: [1, 1.25, 1],
          opacity: [0.1, 0.25, 0.1]
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
        className="absolute top-1/3 -right-40 w-[700px] h-[700px] rounded-full bg-[radial-gradient(circle,rgba(16,42,34,0.6)_0%,transparent_70%)] blur-3xl"
      />

      {/* Floating Animated Gold Ambient Pulse 3 (Bottom Center) */}
      <motion.div
        animate={{
          x: [0, 30, -30, 0],
          y: [0, -40, 20, 0],
          scale: [0.9, 1.15, 0.9],
          opacity: [0.12, 0.28, 0.12]
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
        className="absolute bottom-10 left-1/3 w-[650px] h-[650px] rounded-full bg-[radial-gradient(circle,rgba(201,168,106,0.18)_0%,transparent_70%)] blur-3xl"
      />

      {/* Organic Light Beam Sweeping Overlay */}
      <motion.div
        animate={{
          rotate: [0, 360]
        }}
        transition={{
          duration: 90,
          repeat: Infinity,
          ease: 'linear'
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] opacity-[0.04] bg-[conic-gradient(from_0deg,transparent_0_300deg,rgba(201,168,106,0.8)_360deg)] pointer-events-none"
      />

      {/* Subtle Noise Grid Overlay Texture */}
      <div className="absolute inset-0 bg-[radial-gradient(#C9A86A_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.03]" />
    </div>
  );
};
