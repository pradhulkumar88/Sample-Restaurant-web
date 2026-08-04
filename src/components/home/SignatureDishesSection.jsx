import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Award, Star, Flame, PlusCircle, ArrowRight } from 'lucide-react';
import { menuDishes } from '../../data/menuData';
import { useToast } from '../../context/ToastContext';

export const SignatureDishesSection = ({ setActiveTab }) => {
  const { showToast } = useToast();
  const signatureDishes = menuDishes.filter(d => d.isChefSpecial || d.isPopular).slice(0, 4);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeDish = signatureDishes[activeIndex];

  if (!activeDish) return null;

  const handleOrder = (dish) => {
    showToast(`Added "${dish.name}" to your order list!`, 'success');
  };

  return (
    <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 border-b border-[#C9A86A]/20 pb-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] text-xs font-medium uppercase tracking-[0.2em]">
            <Sparkles className="w-3.5 h-3.5" />
            Culinary Artistry
          </div>
          <h2 className="font-serif text-4xl sm:text-6xl font-normal gold-gradient-text">
            Chef's Signature Spotlight
          </h2>
        </div>

        <button
          onClick={() => setActiveTab('menu')}
          className="px-6 py-3 rounded-full forest-button text-xs font-semibold uppercase tracking-[0.15em] flex items-center gap-2"
        >
          View Full Menu ({menuDishes.length} Dishes) <ArrowRight className="w-4 h-4 text-[#C9A86A]" />
        </button>
      </div>

      {/* Main Showcase Stage: Split Stage (Tabs + High Res Spotlight) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Side: Dish Selector Items (5 cols) */}
        <div className="lg:col-span-5 space-y-3">
          {signatureDishes.map((dish, index) => {
            const isSelected = activeIndex === index;

            return (
              <div
                key={dish.id}
                onClick={() => setActiveIndex(index)}
                className={`p-5 rounded-2xl cursor-pointer transition-all duration-300 border ${
                  isSelected
                    ? 'bg-[#102A22] border-[#C9A86A] shadow-xl shadow-[#C9A86A]/10 scale-[1.02]'
                    : 'bg-[#102A22]/40 border-white/10 hover:border-[#C9A86A]/30 hover:bg-[#102A22]/60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        dish.isVeg ? 'bg-emerald-500' : 'bg-rose-500'
                      }`}
                    />
                    <h3 className={`font-serif text-lg font-semibold transition-colors ${
                      isSelected ? 'gold-gradient-text' : 'text-[#F8F4EC]'
                    }`}>
                      {dish.name}
                    </h3>
                  </div>

                  <span className="font-serif text-lg font-bold text-[#C9A86A]">₹{dish.price}</span>
                </div>
                <p className="text-xs text-[#F8F4EC]/65 line-clamp-1 mt-1 pl-5">
                  {dish.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Right Side: Active Dish Feature Card (7 cols) */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDish.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="glass-panel rounded-3xl overflow-hidden border border-[#C9A86A]/30 shadow-2xl relative"
            >
              {/* High Res Dish Photo */}
              <div className="relative h-80 sm:h-96 w-full overflow-hidden">
                <img
                  src={activeDish.image}
                  alt={activeDish.name}
                  className="w-full h-full object-cover filter contrast-[1.05] brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071310] via-[#071310]/40 to-transparent" />

                {/* Rating Badge */}
                <div className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-[#071310]/85 border border-[#C9A86A]/40 text-[#C9A86A] text-xs font-bold flex items-center gap-1 backdrop-blur-md">
                  <Star className="w-3.5 h-3.5 fill-[#C9A86A]" />
                  {activeDish.rating} / 5.0 Rating
                </div>

                {/* Chef Special Tag */}
                <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] text-xs font-semibold flex items-center gap-1.5 backdrop-blur-md">
                  <Award className="w-3.5 h-3.5" />
                  Chef's Personal Recommendation
                </div>
              </div>

              {/* Dish Meta Body */}
              <div className="p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-3xl font-normal text-[#F8F4EC]">
                      {activeDish.name}
                    </h3>
                    <p className="text-xs text-[#F8F4EC]/75 mt-1 leading-relaxed max-w-xl">
                      {activeDish.description}
                    </p>
                  </div>

                  <span className="font-serif text-4xl font-bold gold-gradient-text shrink-0">
                    ₹{activeDish.price}
                  </span>
                </div>

                {/* Key Ingredients & Culinary Pairings */}
                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[#F8F4EC]/60 font-medium">Ingredients:</span>
                    <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] text-[#C9A86A]">Seeraga Samba Rice</span>
                    <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] text-[#C9A86A]">Pure Ghee</span>
                    <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] text-[#C9A86A]">Wood Dum</span>
                  </div>

                  <button
                    onClick={() => handleOrder(activeDish)}
                    className="px-6 py-3 rounded-full gold-button font-bold text-xs uppercase tracking-[0.15em] flex items-center gap-2"
                  >
                    <PlusCircle className="w-4 h-4 text-[#071310]" />
                    Order Dish to Table
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
