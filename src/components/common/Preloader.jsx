import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Branded intro sequence — a garden-and-dum-biryani take on the animated
// build-up preloaders seen on playful food-brand sites, kept brief so it
// never overstays its welcome for returning guests.
const STAGES = [
  { at: 0, text: 'Soaking Seeraga Samba Rice' },
  { at: 22, text: 'Sealing the Dum Pot' },
  { at: 46, text: 'Slow-Steaming Over Coals' },
  { at: 70, text: 'Lighting the Fairy Lamps' },
  { at: 92, text: "Welcome to D'PARKZ" },
];

const DURATION_MS = 2400;
const RADIUS = 46;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export const Preloader = ({ onDone }) => {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const startRef = useRef(null);

  useEffect(() => {
    // Driven by Date.now() (real wall-clock time) rather than the
    // requestAnimationFrame timestamp, which fully pauses while the tab is
    // backgrounded/hidden — an rAF-only loop can get stuck forever if the
    // tab loses focus during the intro. setInterval still ticks (even if
    // throttled) while hidden, so this always catches up and completes.
    startRef.current = Date.now();
    let done = false;

    const finish = () => {
      if (done) return;
      done = true;
      setProgress(100);
      setExiting(true);
      setTimeout(() => onDone?.(), 550);
    };

    const intervalId = setInterval(() => {
      const elapsed = Date.now() - startRef.current;
      const linear = Math.min(elapsed / DURATION_MS, 1);
      const eased = 1 - Math.pow(1 - linear, 3);
      setProgress(eased * 100);
      if (linear >= 1) {
        clearInterval(intervalId);
        finish();
      }
    }, 30);

    // Hard safety net: never let the intro block the site for more than a
    // few seconds beyond its intended run, no matter what.
    const safetyTimeoutId = setTimeout(finish, DURATION_MS + 1500);

    return () => {
      clearInterval(intervalId);
      clearTimeout(safetyTimeoutId);
    };
  }, [onDone]);

  const currentStage = STAGES.reduce(
    (acc, stage) => (progress >= stage.at ? stage : acc),
    STAGES[0]
  );

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[999999] bg-[#071310] flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Ambient gold glow backdrop */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(201,168,106,0.14)_0,transparent_55%)] pointer-events-none" />

          {/* Logo + Progress Ring */}
          <div className="relative w-32 h-32 flex items-center justify-center">
            <motion.svg
              width="128"
              height="128"
              viewBox="0 0 128 128"
              className="absolute inset-0 -rotate-90"
              animate={{ rotate: [-90, 270] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
            >
              <circle
                cx="64"
                cy="64"
                r={RADIUS}
                fill="none"
                stroke="rgba(201,168,106,0.15)"
                strokeWidth="2"
              />
              <circle
                cx="64"
                cy="64"
                r={RADIUS}
                fill="none"
                stroke="#C9A86A"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={CIRCUMFERENCE * (1 - progress / 100)}
                className="drop-shadow-[0_0_6px_rgba(201,168,106,0.7)]"
              />
            </motion.svg>

            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-20 h-20 rounded-full overflow-hidden border-2 border-[#C9A86A]/70 shadow-[0_0_25px_rgba(201,168,106,0.4)]"
            >
              <img
                src="/images/logo.jpg"
                alt="D'PARKZ"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          {/* Cycling Stage Caption */}
          <div className="h-8 mt-8 flex items-center justify-center px-6">
            <AnimatePresence mode="wait">
              <motion.p
                key={currentStage.text}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="font-display text-sm sm:text-base gold-gradient-text uppercase tracking-[0.15em] text-center whitespace-nowrap"
              >
                {currentStage.text}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Bottom Progress Bar */}
          <div className="fixed bottom-0 inset-x-0 h-[3px] bg-[#102A22]">
            <div
              className="h-full gold-gradient-bg shadow-[0_0_10px_rgba(201,168,106,0.6)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
