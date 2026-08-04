import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Sparkles, Award, Utensils, CheckCircle2, ChevronRight } from 'lucide-react';
import { StaggerText } from '../common/StaggerText';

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
      aroma: 'Rich Smoky acacia Wood',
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
    <section className="py-10 sm:py-14 overflow-hidden px-4 sm:px-8 max-w-7xl mx-auto space-y-12">
      {/* Chapter Title */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] text-[11px] font-medium uppercase tracking-[0.25em]">
          <Flame className="w-3.5 h-3.5 text-[#C9A86A]" />
          Scene II • Wood-Fired Culinary Craft
        </div>
        <h2 className="font-serif text-5xl sm:text-7xl lg:text-8xl font-normal text-[#F8F4EC] leading-[1.05] tracking-tight">
          <StaggerText text="The Art of Slow Dum Preparation" />
        </h2>
        <p className="text-sm sm:text-base text-[#F8F4EC]/80 font-light leading-relaxed">
          We preserve ancestral cooking techniques. Every pot of biryani is sealed with dough and slow-steamed to lock in natural juices, aroma, and tenderness.
        </p>
      </div>

      {/* Asymmetrical Composition with Interactive Hotspot Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

        {/* Left Column: High-Fashion Photography Mask + Dynamic Story overlay (6 Cols) */}
        <div className="lg:col-span-6 relative" data-cursor-text="CRAFT">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPillar.num}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.5 }}
              className="relative rounded-3xl overflow-hidden border border-[#C9A86A]/40 shadow-2xl h-[480px] group [clip-path:polygon(0_0,100%_4%,96%_100%,0_96%)]"
            >
              <img
                src={currentPillar.image}
                alt={currentPillar.title}
                className="w-full h-full object-cover filter contrast-[1.1] brightness-[0.85] group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071310] via-[#071310]/30 to-transparent" />

              {/* Dynamic Aroma Badge Overlay */}
              <div className="absolute top-6 left-6 z-10 px-4 py-1.5 rounded-full bg-[#071310]/85 border border-[#C9A86A]/40 text-[#C9A86A] text-xs font-semibold backdrop-blur-md flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#C9A86A]" />
                {currentPillar.aroma}
              </div>

              {/* Bottom Craft Card Overlay */}
              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl bg-[#071310]/85 border border-[#C9A86A]/30 backdrop-blur-md space-y-2">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#C9A86A] font-bold block">
                  Pillar {currentPillar.num} • {currentPillar.subtitle}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#F8F4EC]">
                  {currentPillar.title}
                </h3>
                <p className="text-xs text-[#F8F4EC]/80 font-light leading-relaxed">
                  {currentPillar.secret}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Column: Interactive 4 Pillars List (6 Cols) */}
        <div className="lg:col-span-6 space-y-4">
          {pillars.map((p, idx) => {
            const isSelected = activePillar === idx;

            return (
              <div
                key={p.num}
                onClick={() => setActivePillar(idx)}
                className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 border ${
                  isSelected
                    ? 'bg-[#102A22] border-[#C9A86A] shadow-xl shadow-[#C9A86A]/10 scale-[1.02]'
                    : 'bg-[#102A22]/40 border-white/10 hover:border-[#C9A86A]/30 hover:bg-[#102A22]/60'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-[#C9A86A] font-bold block">
                      Pillar {p.num}
                    </span>
                    <h4 className={`font-serif text-xl sm:text-2xl font-semibold transition-colors ${
                      isSelected ? 'gold-gradient-text' : 'text-[#F8F4EC]'
                    }`}>
                      {p.title}
                    </h4>
                  </div>

                  <span className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors ${
                    isSelected ? 'bg-[#C9A86A] text-[#071310] border-[#C9A86A]' : 'border-white/10 text-white/40'
                  }`}>
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </div>

                <p className="text-xs text-[#F8F4EC]/75 leading-relaxed mt-2 font-light">
                  {p.technique}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
