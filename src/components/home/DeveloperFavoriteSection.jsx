import React from 'react';
import { motion } from 'framer-motion';
import { Code, Flame, Star, PlusCircle, Sparkles, Award } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { StickerBadge } from '../common/StickerBadge';

export const DeveloperFavoriteSection = () => {
  const { showToast } = useToast();

  const developerFavorites = [
    {
      id: 's1',
      name: 'Dynamite Chicken',
      category: 'Developer Favorite • Signature Starter',
      price: 290,
      rating: 4.9,
      description: 'Crispy fried tender chicken morsels tossed in our secret signature creamy spicy dynamite mayo sauce. Perfectly crisp outside, succulent inside.',
      image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?q=80&w=1000&auto=format&fit=crop',
      badge: 'Dev Choice #01',
      ingredients: ['Crispy Chicken', 'Dynamite Mayo Glaze', 'Spring Onion Sprigs']
    },
    {
      id: 's2',
      name: 'Dynamite Prawn',
      category: 'Developer Favorite • Luxury Seafood',
      price: 360,
      rating: 4.9,
      description: 'Golden fried jumbo tiger prawns drenched in velvety dynamite sauce. Explosive flavor profile with mild chili kick & rich creaminess.',
      image: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?q=80&w=1000&auto=format&fit=crop',
      badge: 'Dev Choice #02',
      ingredients: ['Jumbo Tiger Prawns', 'Secret Chili Mayo', 'Lime Zest']
    }
  ];

  const handleOrder = (dish) => {
    showToast(`Added Developer's Favorite "${dish.name}" to your order list!`, 'success');
  };

  return (
    <section className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 relative z-10">
      {/* Chapter Title Stage */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] text-xs font-medium uppercase tracking-[0.25em]">
          <Code className="w-3.5 h-3.5 text-[#C9A86A]" />
          Chef & Developer Handpicked Favorites
        </div>
        <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl gold-gradient-text leading-tight tracking-tight relative inline-block">
          Developer's Favorite Selection
          <StickerBadge text="Fan Favorite" rotate={-8} className="absolute -top-5 -right-6 sm:-right-16 hidden sm:inline-flex" />
        </h2>
        <p className="text-xs sm:text-base text-[#F8F4EC]/85 max-w-xl mx-auto font-light leading-relaxed">
          Crafted for perfectionists. These two explosive Dynamite signature creations are handpicked by our lead engineers & head chefs for unmatched flavor.
        </p>
      </div>

      {/* 2 Feature Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {developerFavorites.map((dish) => (
          <motion.div
            key={dish.id}
            whileHover={{ y: -8, scale: 1.01 }}
            transition={{ duration: 0.4 }}
            data-cursor-text="FAVORITE"
            className="glass-panel rounded-3xl overflow-hidden border border-[#C9A86A]/35 shadow-2xl relative flex flex-col justify-between group"
          >
            {/* Top Image Spread with Gold Badges */}
            <div className="relative h-72 sm:h-80 w-full overflow-hidden">
              <img
                src={dish.image}
                alt={dish.name}
                loading="lazy"
                className="w-full h-full object-cover filter contrast-[1.1] brightness-[0.85] group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071310] via-[#071310]/30 to-transparent" />

              {/* Top Left Badge */}
              <div className="absolute top-4 left-4 z-10 px-3.5 py-1.5 rounded-full bg-[#071310]/90 border border-[#C9A86A]/40 text-[#C9A86A] text-[10px] font-bold uppercase tracking-widest backdrop-blur-md flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-[#C9A86A]" />
                {dish.badge}
              </div>

              {/* Top Right Rating */}
              <div className="absolute top-4 right-4 z-10 px-3.5 py-1.5 rounded-full bg-[#071310]/90 border border-white/10 text-[#C9A86A] text-xs font-bold flex items-center gap-1.5 backdrop-blur-md">
                <Star className="w-3.5 h-3.5 fill-[#C9A86A]" />
                {dish.rating} / 5.0
              </div>

              {/* Price Tag Overlay */}
              <div className="absolute bottom-4 left-6 z-10">
                <span className="font-serif text-3xl sm:text-5xl font-bold gold-gradient-text drop-shadow-lg">
                  ₹{dish.price}
                </span>
              </div>
            </div>

            {/* Bottom Content Body */}
            <div className="p-6 sm:p-8 space-y-5 bg-[#102A22]/50 backdrop-blur-md flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <span className="text-[10px] text-[#C9A86A] uppercase tracking-[0.25em] font-bold block">
                  {dish.category}
                </span>

                <h3 className="font-display text-2xl sm:text-3xl text-[#F8F4EC] group-hover:gold-gradient-text transition-colors">
                  {dish.name}
                </h3>

                <p className="text-xs sm:text-sm text-[#F8F4EC]/85 font-light leading-relaxed">
                  {dish.description}
                </p>

                {/* Ingredient Badges */}
                <div className="pt-2 flex flex-wrap gap-2">
                  {dish.ingredients.map((ing, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full bg-[#102A22] border border-[#C9A86A]/30 text-[10px] text-[#C9A86A] font-medium"
                    >
                      • {ing}
                    </span>
                  ))}
                </div>
              </div>

              {/* Order Button */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-[11px] text-[#C9A86A] font-bold uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#C9A86A]" />
                  Must-Try Dynamite Recipe
                </span>

                <button
                  onClick={() => handleOrder(dish)}
                  className="px-6 py-3 rounded-full gold-button font-bold text-xs uppercase tracking-[0.15em] flex items-center gap-2"
                >
                  <PlusCircle className="w-4 h-4 text-[#071310]" />
                  Order Favorite
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
