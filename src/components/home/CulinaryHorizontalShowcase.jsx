import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Star, PlusCircle, Award, Flame, ArrowRight, ArrowLeft } from 'lucide-react';
import { menuDishes } from '../../data/menuData';
import { useToast } from '../../context/ToastContext';
import { StickerBadge } from '../common/StickerBadge';

export const CulinaryHorizontalShowcase = () => {
  const { showToast } = useToast();
  const scrollRef = useRef(null);

  const campaignDishes = menuDishes.filter(d => d.isChefSpecial || d.isPopular).slice(0, 5);

  if (!campaignDishes || campaignDishes.length === 0) return null;

  const handleOrder = (dish) => {
    showToast(`Added "${dish.name}" to your order list!`, 'success');
  };

  const scrollNext = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 450, behavior: 'smooth' });
    }
  };

  const scrollPrev = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -450, behavior: 'smooth' });
    }
  };

  const dishStories = [
    {
      story: "Slow wood-steamed Seeraga Samba rice layered with mutton marrow and saffron.",
      tag: "Acacia Wood Dum"
    },
    {
      story: "Traditional Tirunelveli spiced chicken served with spicy brinjal curry.",
      tag: "Nellai Heritage Recipe"
    },
    {
      story: "Fresh button mushrooms & paneer layered with mint and basmati rice.",
      tag: "Pure Botanical Ghee"
    },
    {
      story: "Acacia charcoal-charred chicken spiced with stone-ground red chillies.",
      tag: "Granite Stone Milled"
    },
    {
      story: "Fresh blended forest berries, banana, and mountain wild honey.",
      tag: "Artisanal Botanical"
    }
  ];

  return (
    <section className="py-10 sm:py-14 space-y-8 overflow-hidden relative z-10">
      {/* Chapter Intro Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] text-xs font-medium uppercase tracking-[0.25em]">
            <Sparkles className="w-3.5 h-3.5 text-[#C9A86A]" />
            Chapter II • Culinary Advertising Exhibition
          </div>
          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl gold-gradient-text leading-tight tracking-tight relative inline-block">
            The Signature Culinary Collections
            <StickerBadge text="Chef's Pick" rotate={7} className="absolute -top-5 -right-4 sm:-right-10 hidden sm:inline-flex" />
          </h2>
          <p className="text-xs sm:text-sm text-[#F8F4EC]/85 max-w-xl font-light leading-relaxed">
            Swipe horizontally to explore our high-fashion culinary creations, crafted with local ingredients and slow wood-fire cooking.
          </p>
        </div>

        {/* Scroll Control Buttons */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={scrollPrev}
            className="w-12 h-12 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] flex items-center justify-center hover:bg-[#C9A86A] hover:text-[#071310] transition-colors"
            aria-label="Scroll left"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button
            onClick={scrollNext}
            className="w-12 h-12 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] flex items-center justify-center hover:bg-[#C9A86A] hover:text-[#071310] transition-colors"
            aria-label="Scroll right"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Horizontal Drag/Scroll Gallery Container */}
      <div
        ref={scrollRef}
        className="flex gap-8 overflow-x-auto no-scrollbar px-4 sm:px-8 lg:px-16 py-6 snap-x snap-mandatory"
      >
        {campaignDishes.map((dish, idx) => {
          const meta = dishStories[idx % dishStories.length];

          return (
            <motion.div
              key={dish.id}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.4 }}
              data-cursor-text="TASTE"
              className="snap-center shrink-0 w-[320px] sm:w-[480px] lg:w-[560px] glass-panel rounded-3xl overflow-hidden border border-[#C9A86A]/30 shadow-2xl relative flex flex-col justify-between cursor-pointer group"
            >
              {/* Top Massive Image Spread */}
              <div className="relative h-80 sm:h-[420px] w-full overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  loading="lazy"
                  className="w-full h-full object-cover filter contrast-[1.08] brightness-90 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071310] via-transparent to-black/50" />

                {/* Top Floating Campaign Badge */}
                <div className="absolute top-5 left-5 z-10 px-4 py-1.5 rounded-full bg-[#071310]/85 border border-[#C9A86A]/40 text-[#C9A86A] text-[10px] font-bold uppercase tracking-widest backdrop-blur-md">
                  Campaign No. 0{idx + 1} • {meta.tag}
                </div>

                {/* Rating Pill */}
                <div className="absolute top-5 right-5 z-10 px-3.5 py-1.5 rounded-full bg-[#071310]/85 border border-white/10 text-[#C9A86A] text-xs font-bold flex items-center gap-1.5 backdrop-blur-md">
                  <Star className="w-3.5 h-3.5 fill-[#C9A86A]" />
                  {dish.rating} / 5.0
                </div>

                {/* Price Tag Overlay */}
                <div className="absolute bottom-5 left-6 z-10">
                  <span className="font-serif text-3xl sm:text-5xl font-bold gold-gradient-text drop-shadow-lg">
                    ₹{dish.price}
                  </span>
                </div>
              </div>

              {/* Editorial Content Body */}
              <div className="p-6 sm:p-8 space-y-6 flex-1 flex flex-col justify-between bg-[#102A22]/40 backdrop-blur-md">
                <div className="space-y-3">
                  <span className="text-[10px] text-[#C9A86A] uppercase tracking-[0.25em] font-bold block">
                    {dish.category} • Chef's Personal Choice
                  </span>
                  <h3 className="font-display text-2xl sm:text-4xl text-[#F8F4EC]">
                    {dish.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#F8F4EC]/80 leading-relaxed font-light">
                    {meta.story}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[11px] text-[#C9A86A] font-semibold uppercase tracking-wider">
                    {dish.isVeg ? 'Vegetarian Special' : 'Wood Dum Cooked'}
                  </span>

                  <button
                    onClick={() => handleOrder(dish)}
                    className="px-6 py-3 rounded-full gold-button font-bold text-xs uppercase tracking-[0.15em] flex items-center gap-2"
                  >
                    <PlusCircle className="w-4 h-4 text-[#071310]" />
                    Order Dish to Table
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
