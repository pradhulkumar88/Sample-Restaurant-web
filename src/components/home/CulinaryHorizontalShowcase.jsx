import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Star, PlusCircle, Award, Flame } from 'lucide-react';
import { menuDishes } from '../../data/menuData';
import { useToast } from '../../context/ToastContext';

export const CulinaryHorizontalShowcase = () => {
  const { showToast } = useToast();
  const campaignDishes = menuDishes.filter(d => d.isChefSpecial || d.isPopular).slice(0, 5);

  if (!campaignDishes || campaignDishes.length === 0) return null;

  const handleOrder = (dish) => {
    showToast(`Added "${dish.name}" to your order list!`, 'success');
  };

  return (
    <section className="py-24 space-y-8 overflow-hidden">
      {/* Chapter Intro Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] text-xs font-medium uppercase tracking-[0.25em]">
          <Sparkles className="w-3.5 h-3.5" />
          Chapter II • Culinary Advertising Exhibition
        </div>
        <h2 className="font-serif text-4xl sm:text-7xl font-normal gold-gradient-text leading-tight">
          The Signature Collections
        </h2>
        <p className="text-xs sm:text-sm text-[#F8F4EC]/75 max-w-lg font-light">
          Swipe horizontally to explore our high-fashion culinary creations, crafted with local ingredients and slow wood-fire cooking.
        </p>
      </div>

      {/* Horizontal Drag/Scroll Gallery Container */}
      <div className="flex gap-8 overflow-x-auto no-scrollbar px-4 sm:px-8 lg:px-16 py-6 snap-x snap-mandatory">
        {campaignDishes.map((dish, idx) => (
          <motion.div
            key={dish.id}
            whileHover={{ y: -8 }}
            transition={{ duration: 0.4 }}
            data-cursor-text="TASTE"
            className="snap-center shrink-0 w-[320px] sm:w-[460px] lg:w-[540px] glass-panel rounded-3xl overflow-hidden border border-[#C9A86A]/30 shadow-2xl relative flex flex-col justify-between cursor-pointer"
          >
            {/* Top Massive Image Spread */}
            <div className="relative h-80 sm:h-96 w-full overflow-hidden">
              <img
                src={dish.image}
                alt={dish.name}
                loading="lazy"
                className="w-full h-full object-cover filter contrast-[1.08] brightness-90 hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071310] via-transparent to-black/40" />

              {/* Top Floating Badge */}
              <div className="absolute top-4 left-4 z-10 px-3.5 py-1 rounded-full bg-[#071310]/85 border border-[#C9A86A]/40 text-[#C9A86A] text-[10px] font-bold uppercase tracking-widest backdrop-blur-md">
                Campaign No. 0{idx + 1}
              </div>

              {/* Rating Pill */}
              <div className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-[#071310]/85 border border-white/10 text-[#C9A86A] text-xs font-bold flex items-center gap-1 backdrop-blur-md">
                <Star className="w-3.5 h-3.5 fill-[#C9A86A]" />
                {dish.rating}
              </div>

              {/* Price Tag Overlay */}
              <div className="absolute bottom-4 left-6 z-10">
                <span className="font-serif text-3xl sm:text-4xl font-bold gold-gradient-text drop-shadow-md">
                  ₹{dish.price}
                </span>
              </div>
            </div>

            {/* Editorial Content Body */}
            <div className="p-6 sm:p-8 space-y-6 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-[10px] text-[#C9A86A] uppercase tracking-[0.25em] font-bold block">
                  {dish.category} • Chef's Choice
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F8F4EC]">
                  {dish.name}
                </h3>
                <p className="text-xs text-[#F8F4EC]/75 leading-relaxed line-clamp-3">
                  {dish.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-[11px] text-[#F8F4EC]/60 font-medium">Wood Dum Cooked</span>

                <button
                  onClick={() => handleOrder(dish)}
                  className="px-5 py-2.5 rounded-full gold-button font-bold text-xs uppercase tracking-[0.15em] flex items-center gap-2"
                >
                  <PlusCircle className="w-4 h-4 text-[#071310]" />
                  Order Item
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
