import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useAnimationFrame } from 'framer-motion';
import { Wheat, Flame, Leaf, Citrus, Droplet } from 'lucide-react';

// Ingredient chips that toss and spin at the foot of the footer like
// juggled fruit, and get flung higher when the cursor swipes near them —
// a gold-and-garden take on the Fruit-Ninja-style ingredient icons seen on
// playful food-brand footers.
const INGREDIENTS = [
  { Icon: Wheat, leftPct: 6, size: 52, phase: 0 },
  { Icon: Leaf, leftPct: 25, size: 42, phase: 1.1 },
  { Icon: Flame, leftPct: 48, size: 58, phase: 2.3 },
  { Icon: Citrus, leftPct: 70, size: 44, phase: 3.4 },
  { Icon: Droplet, leftPct: 90, size: 48, phase: 4.6 },
];

const BASE_PEAK = 36; // idle toss height (px)
const KICK_PEAK = 120; // extra height when the cursor is near (px)
const PROXIMITY_PX = 170; // radius of cursor influence (px)

const IngredientChip = ({ Icon, leftPct, size, phase, containerRef, mouseXRef }) => {
  const y = useMotionValue(0);
  const rotate = useMotionValue(0);
  const scale = useMotionValue(1);

  useAnimationFrame((t) => {
    const seconds = t / 1000;
    const bouncePhase = Math.abs(Math.sin(seconds * 1.1 + phase));

    let boost = 0;
    const el = containerRef?.current;
    if (el && mouseXRef.current != null) {
      const rect = el.getBoundingClientRect();
      const iconX = rect.width * (leftPct / 100);
      const dist = Math.abs(mouseXRef.current - iconX);
      if (dist < PROXIMITY_PX) {
        boost = 1 - dist / PROXIMITY_PX;
      }
    }

    const peak = BASE_PEAK + boost * KICK_PEAK;
    y.set(-bouncePhase * peak);
    rotate.set(seconds * (55 + boost * 280) + phase * 40);
    scale.set(1 + boost * 0.3);
  });

  return (
    <motion.div className="absolute bottom-2 sm:bottom-4" style={{ left: `${leftPct}%`, y, rotate, scale }}>
      <div
        className="rounded-full bg-gradient-to-br from-[#e3c489] via-[#C9A86A] to-[#ad8845] border-2 border-[#F8F4EC]/80 shadow-[0_8px_20px_rgba(0,0,0,0.45)] flex items-center justify-center"
        style={{ width: size, height: size }}
      >
        <Icon className="text-[#071310]" style={{ width: size * 0.5, height: size * 0.5 }} />
      </div>
    </motion.div>
  );
};

export const FooterIngredients = ({ containerRef }) => {
  const mouseXRef = useRef(null);

  useEffect(() => {
    const el = containerRef?.current;
    if (!el) return;

    const handleMove = (e) => {
      const rect = el.getBoundingClientRect();
      mouseXRef.current = e.clientX - rect.left;
    };
    const handleLeave = () => {
      mouseXRef.current = null;
    };

    el.addEventListener('mousemove', handleMove);
    el.addEventListener('mouseleave', handleLeave);
    return () => {
      el.removeEventListener('mousemove', handleMove);
      el.removeEventListener('mouseleave', handleLeave);
    };
  }, [containerRef]);

  return (
    <div className="absolute inset-x-0 bottom-0 h-44 sm:h-64 pointer-events-none opacity-80 sm:opacity-95">
      {INGREDIENTS.map((ing, i) => (
        <IngredientChip key={i} {...ing} containerRef={containerRef} mouseXRef={mouseXRef} />
      ))}
    </div>
  );
};
