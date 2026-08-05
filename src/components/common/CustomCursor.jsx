import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const CustomCursor = () => {
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [cursorText, setCursorText] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const [isMoving, setIsMoving] = useState(false);
  const movementTimerRef = useRef(null);

  // 6 Equal-Sized Uniform Avatars (38px diameter matching user screenshot)
  const UNIFORM_SIZE = 38;
  const numNodes = 6;

  const targetPosRef = useRef({ x: -100, y: -100 });
  const positionsRef = useRef(
    Array.from({ length: numNodes }, () => ({ x: -100, y: -100 }))
  );

  // Smooth positions array state rendered at 60fps
  const [renderPoints, setRenderPoints] = useState(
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
      }, 450);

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

  // Buttery Smooth High-Precision Physics Loop
  useEffect(() => {
    let animationFrameId;
    // Fast responsive lerp factors (snappy lead tracking & quick tail follow)
    const lerpFactors = [0.65, 0.52, 0.42, 0.35, 0.28, 0.22];

    const updatePhysics = () => {
      const points = positionsRef.current;
      const target = targetPosRef.current;

      points[0].x += (target.x - points[0].x) * lerpFactors[0];
      points[0].y += (target.y - points[0].y) * lerpFactors[0];

      for (let i = 1; i < numNodes; i++) {
        points[i].x += (points[i - 1].x - points[i].x) * lerpFactors[i];
        points[i].y += (points[i - 1].y - points[i].y) * lerpFactors[i];
      }

      setRenderPoints([...points]);
      animationFrameId = requestAnimationFrame(updatePhysics);
    };

    animationFrameId = requestAnimationFrame(updatePhysics);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  // Generate Smooth Quadratic Bezier Curved SVG Path String
  const generateSmoothPath = (pts) => {
    if (!pts || pts.length < 2) return '';
    if (pts.length === 2) return `M ${pts[0].x} ${pts[0].y} L ${pts[1].x} ${pts[1].y}`;

    let path = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const midX = (p1.x + p2.x) / 2;
      const midY = (p1.y + p2.y) / 2;
      path += ` Q ${p1.x} ${p1.y}, ${midX} ${midY}`;
    }
    const last = pts[pts.length - 1];
    path += ` L ${last.x} ${last.y}`;
    return path;
  };

  const cursorNodes = [
    { id: 0, src: '/images/cursor main.jpg', alt: 'Cursor Main Avatar' },
    { id: 1, src: '/images/cursor image 1.jpg', alt: 'Cursor Image 1' },
    { id: 2, src: '/images/cursor image 2.jpg', alt: 'Cursor Image 2' },
    { id: 3, src: '/images/cursor image 3.avif', alt: 'Cursor Image 3' },
    { id: 4, src: '/images/cursor image 4.jpg', alt: 'Cursor Image 4' },
    { id: 5, src: '/images/cursor image 5.jpg', alt: 'Cursor Image 5' },
  ];

  const activePoints = isMoving ? renderPoints : renderPoints.slice(0, 1);
  const smoothCurveD = generateSmoothPath(activePoints);

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden lg:block overflow-hidden">
      
      {/* 1. SILKY CURVED CONNECTING GLOWING RIBBON STRING */}
      <svg className="fixed inset-0 w-full h-full pointer-events-none z-[9997]">
        <defs>
          <linearGradient id="goldStringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F8F4EC" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#C9A86A" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#C9A86A" stopOpacity="0.35" />
          </linearGradient>
        </defs>
        {isMoving && (
          <path
            d={smoothCurveD}
            fill="none"
            stroke="url(#goldStringGradient)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-opacity duration-300 opacity-95 drop-shadow-[0_0_8px_#C9A86A]"
          />
        )}
      </svg>

      {/* 2. HIGH-DEFINITION CRISP CURSOR AVATAR NODES (Positioned Above Ring Backdrop) */}
      {cursorNodes.map((node, index) => {
        if (!isMoving && index > 0) return null;

        const pos = renderPoints[index] || { x: -100, y: -100 };

        return (
          <div
            key={node.id}
            className="fixed top-0 left-0 rounded-full border-2 border-[#C9A86A] overflow-hidden pointer-events-none bg-[#071310] shadow-[0_0_18px_rgba(201,168,106,0.9)] flex items-center justify-center transition-opacity duration-300 z-[10005]"
            style={{
              width: UNIFORM_SIZE,
              height: UNIFORM_SIZE,
              transform: `translate3d(${pos.x - UNIFORM_SIZE / 2}px, ${pos.y - UNIFORM_SIZE / 2}px, 0px) scale(${isHovered ? (index === 0 ? 1.15 : 0.85) : 1})`,
              opacity: !isMoving && index === 0 ? 1 : 0.98 - index * 0.06
            }}
          >
            <img
              src={node.src}
              alt={node.alt}
              className="w-full h-full object-cover rounded-full filter brightness-105 contrast-[1.15] saturate-[1.05]"
              style={{ imageRendering: 'crisp-edges' }}
            />
          </div>
        );
      })}

      {/* 3. OUTER GLOWING ORBIT RING & HOVER BADGE */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-[#C9A86A]/80 pointer-events-none flex items-center justify-center shadow-[0_0_25px_rgba(201,168,106,0.5)] z-[9998]"
        animate={{
          x: mousePos.x - (cursorText ? 44 : 28),
          y: mousePos.y - (cursorText ? 44 : 28),
          width: cursorText ? 88 : 56,
          height: cursorText ? 88 : 56,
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
