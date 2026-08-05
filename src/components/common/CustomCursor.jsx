import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const CustomCursor = () => {
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [cursorText, setCursorText] = useState('');
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });

      const target = e.target;
      if (target && typeof target.closest === 'function') {
        const cursorEl = target.closest('[data-cursor-text]');
        if (cursorEl) {
          setCursorText(cursorEl.getAttribute('data-cursor-text') || '');
          setIsHovered(true);
          return;
        }

        const isInteractive = target.closest('button, a, input, select, textarea, [role="button"], .cursor-pointer');
        if (isInteractive) {
          setCursorText('OPEN');
          setIsHovered(true);
          return;
        }
      }

      setCursorText('');
      setIsHovered(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Train configuration: 6 trailing spheres with staggered physics
  const trainSpheres = [
    { size: 10, opacity: 0.9, damping: 20, stiffness: 320, mass: 0.1, glow: 'shadow-[0_0_12px_#C9A86A]' },
    { size: 8, opacity: 0.75, damping: 24, stiffness: 270, mass: 0.2, glow: 'shadow-[0_0_10px_#C9A86A]' },
    { size: 6.5, opacity: 0.6, damping: 28, stiffness: 220, mass: 0.35, glow: 'shadow-[0_0_8px_rgba(201,168,106,0.8)]' },
    { size: 5, opacity: 0.45, damping: 32, stiffness: 180, mass: 0.5, glow: 'shadow-[0_0_6px_rgba(201,168,106,0.6)]' },
    { size: 4, opacity: 0.3, damping: 36, stiffness: 140, mass: 0.7, glow: 'shadow-[0_0_5px_rgba(201,168,106,0.4)]' },
    { size: 3, opacity: 0.18, damping: 40, stiffness: 100, mass: 0.9, glow: 'shadow-[0_0_4px_rgba(201,168,106,0.3)]' },
  ];

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden lg:block overflow-hidden">
      
      {/* 1. TRAIN OF FOLLOWING ROUND SPHERES */}
      {!cursorText && trainSpheres.map((sphere, index) => (
        <motion.div
          key={index}
          className={`fixed top-0 left-0 rounded-full bg-[#C9A86A] pointer-events-none ${sphere.glow}`}
          style={{
            width: sphere.size,
            height: sphere.size,
            opacity: sphere.opacity,
          }}
          animate={{
            x: mousePos.x - sphere.size / 2,
            y: mousePos.y - sphere.size / 2,
            scale: isHovered ? 0.6 : 1,
          }}
          transition={{
            type: 'spring',
            damping: sphere.damping,
            stiffness: sphere.stiffness,
            mass: sphere.mass,
          }}
        />
      ))}

      {/* 2. OUTER GLOWING ORBIT RING (Matches Image: Central sphere + outer ring) */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-[#C9A86A]/75 pointer-events-none flex items-center justify-center backdrop-blur-[2px] shadow-[0_0_25px_rgba(201,168,106,0.5)]"
        animate={{
          x: mousePos.x - (cursorText ? 36 : 18),
          y: mousePos.y - (cursorText ? 36 : 18),
          width: cursorText ? 72 : 36,
          height: cursorText ? 72 : 36,
          borderColor: isHovered ? '#C9A86A' : 'rgba(201,168,106,0.65)',
          backgroundColor: isHovered ? 'rgba(16,42,34,0.85)' : 'rgba(201,168,106,0.03)',
          scale: isHovered ? 1.15 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 380,
          damping: 24,
          mass: 0.25,
        }}
      >
        <AnimatePresence>
          {cursorText && (
            <motion.span
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.4 }}
              className="text-[9px] font-bold text-[#C9A86A] uppercase tracking-widest text-center px-1 font-serif select-none drop-shadow-[0_0_8px_rgba(201,168,106,0.8)]"
            >
              {cursorText}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* 3. HEAD GLOWING GOLD ORB IN CENTER OF RING */}
      {!cursorText && (
        <motion.div
          className="fixed top-0 left-0 w-3 h-3 rounded-full bg-[#C9A86A] pointer-events-none shadow-[0_0_12px_#C9A86A]"
          animate={{
            x: mousePos.x - 6,
            y: mousePos.y - 6,
            scale: isHovered ? 1.4 : 1,
          }}
          transition={{
            type: 'spring',
            stiffness: 700,
            damping: 32,
          }}
        />
      )}
    </div>
  );
};
