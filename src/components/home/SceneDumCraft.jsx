import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Sparkles, Award, Utensils, CheckCircle2, ChevronRight, ArrowUpRight } from 'lucide-react';
import { StaggerText } from '../common/StaggerText';
import { StickerBadge } from '../common/StickerBadge';

export const SceneDumCraft = () => {
  const [activePillar, setActivePillar] = useState(0);

  const pillars = [
    {
      num: '01',
      title: 'Seeraga Samba Grain',
      subtitle: 'Native Tamil Heritage Rice',
      image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=1000&auto=format&fit=crop',
      aroma: 'Subtle Nutty & Floral Notes',
      secret: 'Hand-harvested small grains from Tamil soil that absorb mutton juices without breaking.',
      technique: 'Soaked in mountain spring water for 45 minutes prior to dum steaming.'
    },
    {
      num: '02',
      title: 'Acacia Wood Dum',
      subtitle: 'Sealed Clay Pot Cooking',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1000&auto=format&fit=crop',
      aroma: 'Rich Smoky Acacia Wood',
      secret: 'Heavy clay degs are sealed with wet wheat dough and placed over glowing acacia logs.',
      technique: 'Slow-steamed for exactly 180 minutes under low heat coals.'
    },
    {
      num: '03',
      title: 'Stone-Ground Masala',
      subtitle: 'Granite Milled Spices',
      image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=1000&auto=format&fit=crop',
      aroma: 'Warm Cardamom & Star Anise',
      secret: 'Whole Chettinad spices roasted daily over mild flame and ground on granite stone mills.',
      technique: 'Zero artificial preservatives or pre-packaged spice blends.'
    },
    {
      num: '04',
      title: 'Country Farm Ghee',
      subtitle: 'Pure Clarified Butter',
      image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=1000&auto=format&fit=crop',
      aroma: 'Velvety Rich Luxury Finish',
      secret: 'Infused with clarified country farm ghee right before sealing the dough lid.',
      technique: 'Imparts a glossy, melt-in-mouth richness to every rice grain.'
    }
  ];

  const currentPillar = pillars[activePillar];

  return (
    <section className="py-12 sm:py-16 overflow-hidden px-4 sm:px-8 max-w-7xl mx-auto space-y-10 relative z-10">
      {/* Chapter Title Stage */}
      <div className="space-y-3 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] text-[11px] font-medium uppercase tracking-[0.25em]">
          <Flame className="w-3.5 h-3.5 text-[#C9A86A]" />
          Scene II • Wood-Fired Culinary Craft
        </div>
        <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl text-[#F8F4EC] leading-tight tracking-tight relative inline-block">
          The Art of Slow Dum Preparation
          <StickerBadge text="Chef's Secret" rotate={7} className="absolute -top-10 -right-4 sm:-right-28 hidden sm:inline-flex" />
        </h2>
        <p className="text-xs sm:text-sm text-[#F8F4EC]/80 font-light leading-relaxed">
          We preserve ancestral cooking techniques. Every pot of biryani is sealed with dough and slow-steamed to lock in natural juices, aroma, and tenderness.
        </p>
      </div>

      {/* Asymmetrical Composition Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">

        {/* Left Column: High-Fashion Photography Mask (6 Cols) */}
        <div className="lg:col-span-6 relative flex flex-col" data-cursor-text="CRAFT">
          {/* Rotated Accent Sticker */}
          <StickerBadge text="Slow-Steamed" rotate={6} className="absolute -top-4 -right-2 sm:-right-4 z-20" />

          <AnimatePresence mode="wait">
            <motion.div
              key={currentPillar.num}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.4 }}
              className="relative rounded-3xl overflow-hidden border border-[#C9A86A]/40 shadow-2xl h-[400px] sm:h-[440px] w-full flex-1 group [clip-path:polygon(0_0,100%_3%,97%_100%,0_97%)]"
            >
              <img
                src={currentPillar.image}
                alt={currentPillar.title}
                className="w-full h-full object-cover filter contrast-[1.08] brightness-[0.85] group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071310] via-[#071310]/30 to-transparent" />

              {/* Dynamic Aroma Badge Overlay */}
              <div className="absolute top-5 left-5 z-10 px-3.5 py-1.5 rounded-full bg-[#071310]/85 border border-[#C9A86A]/40 text-[#C9A86A] text-[11px] font-semibold backdrop-blur-md flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#C9A86A]" />
                {currentPillar.aroma}
              </div>

              {/* Bottom Craft Card Overlay */}
              <div className="absolute bottom-5 left-5 right-5 p-5 rounded-2xl bg-[#071310]/90 border border-[#C9A86A]/30 backdrop-blur-md space-y-1.5">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#C9A86A] font-bold block">
                  Pillar {currentPillar.num} • {currentPillar.subtitle}
                </span>
                <h3 className="font-display text-2xl text-[#F8F4EC]">
                  {currentPillar.title}
                </h3>
                <p className="text-xs text-[#F8F4EC]/80 font-light leading-relaxed">
                  {currentPillar.secret}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Column: 2x2 Grid of 4 Pillars (6 Cols) */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {pillars.map((p, idx) => {
            const isSelected = activePillar === idx;

            return (
              <motion.div
                key={p.num}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                onClick={() => setActivePillar(idx)}
                className={`p-5 rounded-2xl cursor-pointer transition-all duration-300 border flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#102A22] border-[#C9A86A] shadow-xl shadow-[#C9A86A]/10'
                    : 'bg-[#102A22]/40 border-white/10 hover:border-[#C9A86A]/40 hover:bg-[#102A22]/60'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-[#C9A86A] font-bold">
                      Pillar {p.num}
                    </span>
                    <span className={`w-7 h-7 rounded-full border flex items-center justify-center transition-colors ${
                      isSelected ? 'bg-[#C9A86A] text-[#071310] border-[#C9A86A]' : 'border-white/10 text-white/40'
                    }`}>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <h4 className={`font-display text-lg transition-colors ${
                    isSelected ? 'gold-gradient-text' : 'text-[#F8F4EC]'
                  }`}>
                    {p.title}
                  </h4>

                  <p className="text-[11px] text-[#F8F4EC]/75 leading-relaxed font-light">
                    {p.technique}
                  </p>
                </div>

                {isSelected && (
                  <span className="text-[9px] uppercase tracking-widest text-[#C9A86A] font-bold block pt-2">
                    • Active View
                  </span>
                )}
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
