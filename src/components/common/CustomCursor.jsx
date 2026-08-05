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

  // 5 Custom User Images forming the cursor train in sequential order
  const cursorImages = [
    {
      src: '/images/cursor image 1.jpg',
      size: 40,
      opacity: 1.0,
      border: 'border-2 border-[#C9A86A] shadow-[0_0_15px_#C9A86A]',
      stiffness: 350,
      damping: 22,
      mass: 0.1
    },
    {
      src: '/images/cursor image 2.jpg',
      size: 34,
      opacity: 0.9,
      border: 'border-2 border-[#C9A86A]/85 shadow-[0_0_12px_rgba(201,168,106,0.8)]',
      stiffness: 280,
      damping: 25,
      mass: 0.22
    },
    {
      src: '/images/cursor image 3.avif',
      size: 28,
      opacity: 0.8,
      border: 'border border-[#C9A86A]/75 shadow-[0_0_10px_rgba(201,168,106,0.6)]',
      stiffness: 220,
      damping: 28,
      mass: 0.38
    },
    {
      src: '/images/cursor image 4.jpg',
      size: 24,
      opacity: 0.7,
      border: 'border border-[#C9A86A]/65 shadow-[0_0_8px_rgba(201,168,106,0.5)]',
      stiffness: 170,
      damping: 32,
      mass: 0.55
    },
    {
      src: '/images/cursor image 5.jpg',
      size: 20,
      opacity: 0.55,
      border: 'border border-[#C9A86A]/50 shadow-[0_0_6px_rgba(201,168,106,0.4)]',
      stiffness: 120,
      damping: 36,
      mass: 0.75
    }
  ];

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden lg:block overflow-hidden">

      {/* 1. TRAIN OF 5 SEQUENTIAL CURSOR IMAGES */}
      {cursorImages.map((imgItem, index) => (
        <motion.div
          key={index}
          className={`fixed top-0 left-0 rounded-full overflow-hidden pointer-events-none bg-[#071310] ${imgItem.border}`}
          style={{
            width: imgItem.size,
            height: imgItem.size,
            opacity: imgItem.opacity,
            zIndex: 9999 - index
          }}
          animate={{
            x: mousePos.x - imgItem.size / 2,
            y: mousePos.y - imgItem.size / 2,
            scale: isHovered ? 0.65 : 1,
          }}
          transition={{
            type: 'spring',
            damping: imgItem.damping,
            stiffness: imgItem.stiffness,
            mass: imgItem.mass,
          }}
        >
          <img
            src={imgItem.src}
            alt={`Cursor Avatar ${index + 1}`}
            className="w-full h-full object-cover rounded-full filter brightness-105 contrast-[1.08]"
          />
        </motion.div>
      ))}

      {/* 2. OUTER GLOWING ORBIT RING & HOVER BADGE */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-[#C9A86A]/80 pointer-events-none flex items-center justify-center backdrop-blur-[2px] shadow-[0_0_25px_rgba(201,168,106,0.6)]"
        animate={{
          x: mousePos.x - (cursorText ? 42 : 26),
          y: mousePos.y - (cursorText ? 42 : 26),
          width: cursorText ? 84 : 52,
          height: cursorText ? 84 : 52,
          borderColor: isHovered ? '#C9A86A' : 'rgba(201,168,106,0.7)',
          backgroundColor: isHovered ? 'rgba(16,42,34,0.85)' : 'transparent',
          scale: isHovered ? 1.15 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 400,
          damping: 24,
          mass: 0.2,
        }}
      >
        <AnimatePresence>
          {cursorText && (
            <motion.span
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.4 }}
              className="text-[9px] font-bold text-[#C9A86A] uppercase tracking-widest text-center px-1 font-serif select-none drop-shadow-[0_0_8px_rgba(201,168,106,0.9)]"
            >
              {cursorText}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
