import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [cursorText, setCursorText] = useState('');
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });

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

    window.addEventListener('mousemove', updateMousePosition);
    return () => window.removeEventListener('mousemove', updateMousePosition);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden lg:block overflow-hidden">
      {/* Outer Smooth Lagging Gold Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-[#C9A86A]/70 pointer-events-none flex items-center justify-center backdrop-blur-[2px] shadow-[0_0_20px_rgba(201,168,106,0.35)]"
        animate={{
          x: mousePosition.x - (cursorText ? 36 : 16),
          y: mousePosition.y - (cursorText ? 36 : 16),
          width: cursorText ? 72 : 32,
          height: cursorText ? 72 : 32,
          borderColor: isHovered ? '#C9A86A' : 'rgba(201,168,106,0.5)',
          backgroundColor: isHovered ? 'rgba(16,42,34,0.75)' : 'transparent'
        }}
        transition={{ type: 'spring', stiffness: 350, damping: 25, mass: 0.3 }}
      >
        <AnimatePresence>
          {cursorText && (
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="text-[9px] font-bold text-[#C9A86A] uppercase tracking-widest text-center px-1 font-serif select-none"
            >
              {cursorText}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Inner Pin Dot */}
      {!cursorText && (
        <motion.div
          className="fixed top-0 left-0 w-2 h-2 rounded-full bg-[#C9A86A] pointer-events-none shadow-[0_0_8px_#C9A86A]"
          animate={{
            x: mousePosition.x - 4,
            y: mousePosition.y - 4,
            scale: isHovered ? 0.5 : 1
          }}
          transition={{ type: 'spring', stiffness: 600, damping: 30 }}
        />
      )}
    </div>
  );
};
