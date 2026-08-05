import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const CustomCursor = () => {
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [cursorText, setCursorText] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const [isMoving, setIsMoving] = useState(false);
  const movementTimerRef = useRef(null);

  // 6 Equal-Sized Cursor Nodes (36px uniform size matching user image)
  const UNIFORM_SIZE = 36;
  const numNodes = 6;

  // Realtime positions array for all 6 nodes
  const [positions, setPositions] = useState(
    Array.from({ length: numNodes }, () => ({ x: -100, y: -100 }))
  );

  const targetPosRef = useRef({ x: -100, y: -100 });
  const positionsRef = useRef(
    Array.from({ length: numNodes }, () => ({ x: -100, y: -100 }))
  );

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      targetPosRef.current = { x, y };
      setMousePos({ x, y });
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

  // Smooth 60fps requestAnimationFrame lerp loop to track coordinates for nodes & string path
  useEffect(() => {
    let animationFrameId;

    // Lerp friction factors for train chain physics
    const lerpFactors = [0.45, 0.32, 0.24, 0.18, 0.14, 0.10];

    const updatePhysics = () => {
      const currentPoints = positionsRef.current;
      const target = targetPosRef.current;

      // Node 0 tracks mouse target
      currentPoints[0].x += (target.x - currentPoints[0].x) * lerpFactors[0];
      currentPoints[0].y += (target.y - currentPoints[0].y) * lerpFactors[0];

      // Nodes 1 to 5 track previous node in sequence
      for (let i = 1; i < numNodes; i++) {
        currentPoints[i].x += (currentPoints[i - 1].x - currentPoints[i].x) * lerpFactors[i];
        currentPoints[i].y += (currentPoints[i - 1].y - currentPoints[i].y) * lerpFactors[i];
      }

      setPositions([...currentPoints]);
      animationFrameId = requestAnimationFrame(updatePhysics);
    };

    animationFrameId = requestAnimationFrame(updatePhysics);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  const cursorNodes = [
    { id: 0, src: '/images/cursor main.jpg', alt: 'Cursor Main Avatar' },
    { id: 1, src: '/images/cursor image 1.jpg', alt: 'Cursor Image 1' },
    { id: 2, src: '/images/cursor image 2.jpg', alt: 'Cursor Image 2' },
    { id: 3, src: '/images/cursor image 3.avif', alt: 'Cursor Image 3' },
    { id: 4, src: '/images/cursor image 4.jpg', alt: 'Cursor Image 4' },
    { id: 5, src: '/images/cursor image 5.jpg', alt: 'Cursor Image 5' },
  ];

  // Construct SVG Path String connecting all active node centers
  const activeNodesCount = isMoving ? numNodes : 1;
  const pathD = positions
    .slice(0, activeNodesCount)
    .reduce((acc, point, idx) => {
      return idx === 0 ? `M ${point.x} ${point.y}` : `${acc} L ${point.x} ${point.y}`;
    }, '');

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden lg:block overflow-hidden">
      
      {/* 1. GLOWING CONNECTING STRING LINE (Matches User Image) */}
      {isMoving && (
        <svg className="fixed inset-0 w-full h-full pointer-events-none z-[9997]">
          <path
            d={pathD}
            fill="none"
            stroke="#C9A86A"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="opacity-80 drop-shadow-[0_0_8px_#C9A86A]"
          />
        </svg>
      )}

      {/* 2. EQUAL-SIZED UNIFORM CURSOR NODES CONNECTED BY STRING */}
      {cursorNodes.map((node, index) => {
        if (!isMoving && index > 0) return null;

        const pos = positions[index] || { x: -100, y: -100 };

        return (
          <div
            key={node.id}
            className="fixed top-0 left-0 rounded-full border-2 border-[#C9A86A] overflow-hidden pointer-events-none bg-[#071310] shadow-[0_0_14px_rgba(201,168,106,0.8)] flex items-center justify-center transition-transform duration-200"
            style={{
              width: UNIFORM_SIZE,
              height: UNIFORM_SIZE,
              transform: `translate3d(${pos.x - UNIFORM_SIZE / 2}px, ${pos.y - UNIFORM_SIZE / 2}px, 0px) scale(${isHovered ? (index === 0 ? 1.2 : 0.85) : 1})`,
              zIndex: 9999 - index,
              opacity: !isMoving && index === 0 ? 1 : 0.95 - index * 0.05
            }}
          >
            <img
              src={node.src}
              alt={node.alt}
              className="w-full h-full object-cover rounded-full filter brightness-105 contrast-[1.08]"
            />
          </div>
        );
      })}

      {/* 3. OUTER GLOWING ORBIT RING & HOVER BADGE */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-[#C9A86A]/80 pointer-events-none flex items-center justify-center backdrop-blur-[2px] shadow-[0_0_25px_rgba(201,168,106,0.6)] z-[10000]"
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
