import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useSpring } from 'framer-motion';

export const CustomCursor = () => {
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [cursorText, setCursorText] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const [isMoving, setIsMoving] = useState(false);
  const movementTimerRef = useRef(null);

  // Position history for nodes to render SVG connecting line
  const [nodePositions, setNodePositions] = useState([]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      setIsMoving(true);

      if (movementTimerRef.current) {
        clearTimeout(movementTimerRef.current);
      }

      movementTimerRef.current = setTimeout(() => {
        setIsMoving(false);
      }, 400);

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

  // 6 Equal-Sized Cursor Images (Uniform 36px size for ALL avatars matching screenshot)
  const UNIFORM_SIZE = 36;

  const cursorNodes = [
    { id: 0, src: '/images/cursor main.jpg', alt: 'Cursor Main Avatar', mass: 0.08, stiffness: 450, damping: 22 },
    { id: 1, src: '/images/cursor image 1.jpg', alt: 'Cursor Image 1', mass: 0.18, stiffness: 320, damping: 24 },
    { id: 2, src: '/images/cursor image 2.jpg', alt: 'Cursor Image 2', mass: 0.32, stiffness: 240, damping: 26 },
    { id: 3, src: '/images/cursor image 3.avif', alt: 'Cursor Image 3', mass: 0.48, stiffness: 180, damping: 28 },
    { id: 4, src: '/images/cursor image 4.jpg', alt: 'Cursor Image 4', mass: 0.65, stiffness: 140, damping: 32 },
    { id: 5, src: '/images/cursor image 5.jpg', alt: 'Cursor Image 5', mass: 0.85, stiffness: 100, damping: 36 },
  ];

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden lg:block overflow-hidden">

      {/* 1. EQUAL-SIZED UNIFORM CURSOR NODES */}
      {cursorNodes.map((node, index) => {
        // When cursor is still, hide trailing nodes so ONLY cursor main is shown cleanly
        if (!isMoving && index > 0) return null;

        return (
          <motion.div
            key={node.id}
            className="fixed top-0 left-0 rounded-full border-2 border-[#C9A86A] overflow-hidden pointer-events-none bg-[#071310] shadow-[0_0_14px_rgba(201,168,106,0.7)] flex items-center justify-center"
            style={{
              width: UNIFORM_SIZE,
              height: UNIFORM_SIZE,
              zIndex: 9999 - index,
              opacity: !isMoving && index === 0 ? 1 : 0.95 - index * 0.05
            }}
            animate={{
              x: mousePos.x - UNIFORM_SIZE / 2,
              y: mousePos.y - UNIFORM_SIZE / 2,
              scale: isHovered ? (index === 0 ? 1.2 : 0.85) : 1,
            }}
            transition={{
              type: 'spring',
              damping: node.damping,
              stiffness: node.stiffness,
              mass: node.mass,
            }}
          >
            <img
              src={node.src}
              alt={node.alt}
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
