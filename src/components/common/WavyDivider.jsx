import React from 'react';

// Thin flowing gold wave line used as an organic section separator,
// replacing a plain straight border between chapters.
export const WavyDivider = ({ flip = false, className = '' }) => {
  return (
    <div className={`w-full flex justify-center pointer-events-none select-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        className={`w-full max-w-7xl h-8 sm:h-12 ${flip ? 'scale-y-[-1]' : ''}`}
      >
        <defs>
          <linearGradient id="wavyDividerGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C9A86A" stopOpacity="0" />
            <stop offset="20%" stopColor="#C9A86A" stopOpacity="0.75" />
            <stop offset="50%" stopColor="#F8F4EC" stopOpacity="0.95" />
            <stop offset="80%" stopColor="#C9A86A" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#C9A86A" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0,30 C 180,60 360,0 540,30 C 720,60 900,0 1080,30 C 1260,60 1350,10 1440,30"
          fill="none"
          stroke="url(#wavyDividerGradient)"
          strokeWidth="2"
          strokeLinecap="round"
          className="drop-shadow-[0_0_6px_rgba(201,168,106,0.5)]"
        />
      </svg>
    </div>
  );
};
