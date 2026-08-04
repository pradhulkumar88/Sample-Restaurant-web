import React from 'react';
import { motion } from 'framer-motion';

export const StaggerText = ({ text, className = "", delay = 0 }) => {
  const words = text.split(" ");

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: delay * i }
    })
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        damping: 18,
        stiffness: 100
      }
    },
    hidden: {
      opacity: 0,
      y: '80%'
    }
  };

  return (
    <motion.span
      className={`inline-flex flex-wrap items-center justify-center gap-x-[0.28em] gap-y-1 ${className}`}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
    >
      {words.map((word, index) => (
        <motion.span variants={child} key={index} className="inline-block whitespace-nowrap">
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
};
