import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const CustomCursor = () => {
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [cursorText, setCursorText] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const [isMoving, setIsMoving] = useState(false);
  const movementTimerRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      setIsMoving(true);

      if (movementTimerRef.current) {
        clearTimeout(movementTimerRef.current);
      }

      // Reset moving state to false after 350ms of stillness
      movementTimerRef.current = setTimeout(() => {
        setIsMoving(false);
      }, 350);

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
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (movementTimerRef.current) clearTimeout(movementTimerRef.current);
    };
  }, []);

  // 6 Custom Images for Cursor: Lead is 'cursor main.jpg' when still, followed by images 1-5
  const cursorImages = [
    {
      src: isMoving ? '/images/cursor main.jpg' : '/images/cursor main.jpg',
      stillSrc: '/images/cursor main.jpg',
      movingSrc: '/images/cursor main.jpg',
      size: 42,
      opacity: 1.0,
      border: 'border-2 border-[#C9A86A] shadow-[0_0_16px_#C9A86A]',
      stiffness: 400,
      damping: 22,
      mass: 0.08
    },
    {
      src: '/images/cursor image 1.jpg',
      size: 36,
      opacity: 0.9,
      border: 'border-2 border-[#C9A86A]/85 shadow-[0_0_12px_rgba(201,168,106,0.8)]',
      stiffness: 300,
      damping: 24,
      mass: 0.18
    },
    {
      src: '/images/cursor image 2.jpg',
      size: 30,
      opacity: 0.8,
      border: 'border border-[#C9A86A]/75 shadow-[0_0_10px_rgba(201,168,106,0.6)]',
      stiffness: 240,
      damping: 27,
      mass: 0.32
    },
    {
      src: '/images/cursor image 3.avif',
      size: 25,
      opacity: 0.7,
      border: 'border border-[#C9A86A]/65 shadow-[0_0_8px_rgba(201,168,106,0.5)]',
      stiffness: 190,
      damping: 30,
      mass: 0.48
    },
    {
      src: '/images/cursor image 4.jpg',
      size: 21,
      opacity: 0.58,
      border: 'border border-[#C9A86A]/55 shadow-[0_0_6px_rgba(201,168,106,0.4)]',
      stiffness: 140,
      damping: 34,
      mass: 0.65
    },
    {
      src: '/images/cursor image 5.jpg',
      size: 17,
      opacity: 0.45,
      border: 'border border-[#C9A86A]/45 shadow-[0_0_5px_rgba(201,168,106,0.3)]',
      stiffness: 100,
      damping: 38,
      mass: 0.85
    }
  ];

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden lg:block overflow-hidden">

      {/* 1. TRAIN OF CURSOR IMAGES (LEAD HAS CURSOR MAIN WHEN STILL) */}
      {cursorImages.map((imgItem, index) => {
        // When cursor is still, hide trailing images so ONLY cursor main is shown cleanly
        if (!isMoving && index > 0) return null;

        const currentSrc = (index === 0 && !isMoving) ? '/images/cursor main.jpg' : imgItem.src;

        return (
          <motion.div
            key={index}
            className={`fixed top-0 left-0 rounded-full overflow-hidden pointer-events-none bg-[#071310] ${imgItem.border}`}
            style={{
              width: imgItem.size,
              height: imgItem.size,
              opacity: !isMoving && index === 0 ? 1 : imgItem.opacity,
              zIndex: 9999 - index
            }}
            animate={{
              x: mousePos.x - imgItem.size / 2,
              y: mousePos.y - imgItem.size / 2,
              scale: isHovered ? (index === 0 ? 1.1 : 0.6) : 1,
            }}
            transition={{
              type: 'spring',
              damping: imgItem.damping,
              stiffness: imgItem.stiffness,
              mass: imgItem.mass,
            }}
          >
            <img
              src={currentSrc}
              alt={index === 0 ? "Cursor Main Avatar" : `Cursor Trailing Avatar ${index}`}
              className="w-full h-full object-cover rounded-full filter brightness-105 contrast-[1.08]"
            />
          </motion.div>
        );
      })}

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
