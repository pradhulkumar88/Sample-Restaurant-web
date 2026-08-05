import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const CustomCursor = () => {
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [cursorText, setCursorText] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const [isMoving, setIsMoving] = useState(false);
  const movementTimerRef = useRef(null);

  // 6 Equal-Sized Uniform Avatars (36px diameter matching user screenshot)
  const UNIFORM_SIZE = 36;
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

  // Buttery Smooth High-Precision Physics Loop (Calibrated Lerp Friction)
  useEffect(() => {
    let animationFrameId;

    // Fluid spring lerp factors for silky liquid motion
    const lerpFactors = [0.38, 0.25, 0.18, 0.13, 0.09, 0.065];

    const updatePhysics = () => {
      const points = positionsRef.current;
      const target = targetPosRef.current;

      // Lead Node 0 follows target with smooth spring lerp
      points[0].x += (target.x - points[0].x) * lerpFactors[0];
      points[0].y += (target.y - points[0].y) * lerpFactors[0];

      // Trailing Nodes 1-5 follow previous node smoothly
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
            <stop offset="0%" stopColor="#F8F4EC" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#C9A86A" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#C9A86A" stopOpacity="0.3" />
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
            className="transition-opacity duration-300 opacity-90 drop-shadow-[0_0_10px_#C9A86A]"
          />
        )}
      </svg>

      {/* 2. EQUAL-SIZED UNIFORM CURSOR AVATAR NODES */}
      {cursorNodes.map((node, index) => {
        if (!isMoving && index > 0) return null;

        const pos = renderPoints[index] || { x: -100, y: -100 };

        return (
          <div
            key={node.id}
            className="fixed top-0 left-0 rounded-full border-2 border-[#C9A86A] overflow-hidden pointer-events-none bg-[#071310] shadow-[0_0_16px_rgba(201,168,106,0.85)] flex items-center justify-center transition-opacity duration-300"
            style={{
              width: UNIFORM_SIZE,
              height: UNIFORM_SIZE,
              transform: `translate3d(${pos.x - UNIFORM_SIZE / 2}px, ${pos.y - UNIFORM_SIZE / 2}px, 0px) scale(${isHovered ? (index === 0 ? 1.2 : 0.85) : 1})`,
              zIndex: 9999 - index,
              opacity: !isMoving && index === 0 ? 1 : 0.95 - index * 0.08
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
