import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { galleryCategories, galleryPhotos } from '../../data/galleryData';
import { LightboxModal } from './LightboxModal';
import { Maximize2, Sparkles, ArrowUpRight } from 'lucide-react';

export const GalleryGrid = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredPhotos = activeCategory === 'all'
    ? galleryPhotos
    : galleryPhotos.filter(p => p.category === activeCategory);

  const handleOpenLightbox = (index) => {
    setLightboxIndex(index);
  };

  const handlePrev = () => {
    setLightboxIndex(prev => (prev > 0 ? prev - 1 : filteredPhotos.length - 1));
  };

  const handleNext = () => {
    setLightboxIndex(prev => (prev < filteredPhotos.length - 1 ? prev + 1 : 0));
  };

  return (
    <div className="space-y-6 relative z-10">
      {/* Category Navigation Pills */}
      <div className="flex items-center justify-center gap-2 flex-wrap">
        {galleryCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-5 py-2.5 rounded-full text-xs font-serif transition-all border ${
              activeCategory === cat.id
                ? 'bg-[#C9A86A] text-[#071310] font-bold border-[#C9A86A] shadow-lg shadow-[#C9A86A]/20'
                : 'bg-[#102A22]/50 text-[#F8F4EC]/75 border-white/10 hover:border-[#C9A86A]/40 hover:text-white'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Luxury Visual Atmosphere Cards Grid */}
      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {filteredPhotos.map((photo, index) => {
            const tilt = [-2, 2, -1.5, 1.5][index % 4];

            return (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95, rotate: tilt }}
              animate={{ opacity: 1, scale: 1, rotate: tilt }}
              exit={{ opacity: 0, scale: 0.95 }}
              whileHover={{ rotate: 0, scale: 1.02 }}
              transition={{ duration: 0.4 }}
              key={photo.id}
              onClick={() => handleOpenLightbox(index)}
              data-cursor-text="VIEW"
              className="glass-card rounded-3xl overflow-hidden border-2 border-[#C9A86A]/40 relative group cursor-pointer shadow-2xl h-[380px] flex flex-col justify-between"
            >
              {/* Background Photo */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <img
                  src={photo.image}
                  alt={photo.title}
                  loading="lazy"
                  className="w-full h-full object-cover filter contrast-[1.08] brightness-[0.75] group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071310] via-[#071310]/40 to-transparent" />
              </div>

              {/* Top Category Badge */}
              <div className="relative z-10 p-5 flex items-center justify-between">
                <span className="px-3.5 py-1 rounded-full bg-[#071310]/85 border border-[#C9A86A]/40 text-[#C9A86A] text-[10px] font-bold uppercase tracking-widest backdrop-blur-md">
                  {photo.category}
                </span>

                <span className="w-9 h-9 rounded-full bg-[#C9A86A]/20 border border-[#C9A86A] flex items-center justify-center text-[#C9A86A] group-hover:bg-[#C9A86A] group-hover:text-[#071310] transition-colors shrink-0">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>

              {/* Bottom Card Title & Subtitle */}
              <div className="relative z-10 p-6 space-y-1.5 bg-gradient-to-t from-[#071310] via-[#071310]/85 to-transparent pt-10">
                <h4 className="font-display text-2xl text-[#F8F4EC] group-hover:gold-gradient-text transition-colors">
                  {photo.title}
                </h4>
                <p className="text-xs text-[#F8F4EC]/75 font-light line-clamp-2 leading-relaxed">
                  {photo.subtitle}
                </p>
              </div>
            </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox Component */}
      <LightboxModal
        isOpen={lightboxIndex !== null}
        photoIndex={lightboxIndex}
        photos={filteredPhotos}
        onClose={() => setLightboxIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  );
};
