import React, { useState } from 'react';
import { galleryCategories, galleryPhotos } from '../../data/galleryData';
import { LightboxModal } from './LightboxModal';
import { Maximize2, Sparkles } from 'lucide-react';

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
    <div className="space-y-8">
      {/* Category Pills */}
      <div className="flex items-center justify-center gap-2 flex-wrap">
        {galleryCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-4 py-2 rounded-full text-xs font-medium transition-all border ${
              activeCategory === cat.id
                ? 'bg-[#C9A86A]/20 text-[#F8F4EC] border-[#C9A86A] font-semibold shadow-md'
                : 'bg-[#102A22]/50 text-[#F8F4EC]/75 border-white/10 hover:border-[#C9A86A]/40 hover:text-white'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Pinterest Masonry Grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
        {filteredPhotos.map((photo, index) => (
          <div
            key={photo.id}
            onClick={() => handleOpenLightbox(index)}
            className="break-inside-avoid relative rounded-2xl overflow-hidden group cursor-pointer border border-white/10 glass-card"
          >
            <img
              src={photo.image}
              alt={photo.title}
              loading="lazy"
              className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
            />

            {/* Hover Backdrop Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#080d0b] via-[#080d0b]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-emerald-400 font-bold block mb-1">
                    {photo.category}
                  </span>
                  <h4 className="font-luxury text-lg font-bold text-white leading-tight">
                    {photo.title}
                  </h4>
                  <p className="text-xs text-slate-300 line-clamp-1 mt-0.5">
                    {photo.subtitle}
                  </p>
                </div>

                <div className="w-10 h-10 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center font-bold shadow-xl shrink-0 ml-2">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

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
