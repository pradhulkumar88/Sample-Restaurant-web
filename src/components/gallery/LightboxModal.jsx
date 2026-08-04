import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn, Info } from 'lucide-react';

export const LightboxModal = ({ isOpen, photoIndex, photos, onClose, onPrev, onNext }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, photoIndex, photos, onClose, onPrev, onNext]);

  if (!isOpen || photoIndex === null || !photos[photoIndex]) return null;

  const currentPhoto = photos[photoIndex];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-8">
        {/* Top Control Bar */}
        <div className="flex items-center justify-between text-white z-10 max-w-7xl mx-auto w-full">
          <div>
            <span className="font-luxury text-lg font-bold gold-gradient-text">{currentPhoto.title}</span>
            <span className="text-xs text-slate-400 block">{currentPhoto.subtitle}</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-amber-400 px-3 py-1 rounded-full bg-white/10 border border-white/10">
              {photoIndex + 1} / {photos.length}
            </span>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Close Lightbox"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Main Lightbox Stage */}
        <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
          {/* Previous Arrow */}
          <button
            onClick={onPrev}
            className="absolute left-2 sm:left-6 z-20 p-3 rounded-full bg-black/60 hover:bg-amber-500 hover:text-slate-950 text-white border border-white/20 transition-all shadow-2xl"
            aria-label="Previous photo"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Active Image */}
          <motion.div
            key={currentPhoto.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="max-h-[75vh] max-w-full flex items-center justify-center p-2"
          >
            <img
              src={currentPhoto.image}
              alt={currentPhoto.title}
              className="max-h-[75vh] max-w-[90vw] object-contain rounded-2xl shadow-2xl border border-white/10"
            />
          </motion.div>

          {/* Next Arrow */}
          <button
            onClick={onNext}
            className="absolute right-2 sm:right-6 z-20 p-3 rounded-full bg-black/60 hover:bg-amber-500 hover:text-slate-950 text-white border border-white/20 transition-all shadow-2xl"
            aria-label="Next photo"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Keyboard hint bar */}
        <div className="text-center text-[11px] text-slate-500 z-10">
          Use Keyboard <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-slate-300">←</kbd> <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-slate-300">→</kbd> to navigate, <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-slate-300">ESC</kbd> to close.
        </div>
      </div>
    </AnimatePresence>
  );
};
