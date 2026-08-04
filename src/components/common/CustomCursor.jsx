import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });

      // Safely check if hovering interactive elements
      const target = e.target;
      const isInteractive = target && typeof target.closest === 'function'
        ? target.closest('button, a, input, select, textarea, [role="button"], .cursor-pointer')
        : false;

      setIsHovered(!!isInteractive);
    };

    window.addEventListener('mousemove', updateMousePosition);
    return () => window.removeEventListener('mousemove', updateMousePosition);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[999] hidden lg:block overflow-hidden">
      {/* Outer Smooth Lagging Gold Ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-[#C9A86A]/60 pointer-events-none shadow-[0_0_15px_rgba(201,168,106,0.3)]"
        animate={{
          x: mousePosition.x - 16,
          y: mousePosition.y - 16,
          scale: isHovered ? 2 : 1,
          borderColor: isHovered ? '#C9A86A' : 'rgba(201,168,106,0.5)',
          backgroundColor: isHovered ? 'rgba(201,168,106,0.1)' : 'transparent'
        }}
        transition={{ type: 'spring', stiffness: 250, damping: 20, mass: 0.5 }}
      />
      {/* Inner Pin Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-[#C9A86A] pointer-events-none shadow-[0_0_8px_#C9A86A]"
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
          scale: isHovered ? 0.5 : 1
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 28 }}
      />
    </div>
  );
};
