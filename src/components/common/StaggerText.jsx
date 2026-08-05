import React from 'react';
import { motion } from 'framer-motion';

export const StaggerText = ({ text, className = "" }) => {
  return (
    <motion.span
      initial={{ opacity: 1, y: 0 }}
      animate={{ opacity: 1, y: 0 }}
      className={`inline-block ${className}`}
    >
      {text}
    </motion.span>
  );
};
