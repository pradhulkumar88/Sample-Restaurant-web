import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Award, Star, Compass, Flame, ShieldCheck } from 'lucide-react';
import { ParallaxImage } from '../common/ParallaxImage';
import { StickerBadge } from '../common/StickerBadge';

export const SceneSanctuary = () => {
  const [activeAct, setActiveAct] = useState(0);

  const storyActs = [
    {
      act: 'Act I',
      title: 'The Sanctuary Escape',
      highlight: 'Away from City Traffic',
      content: 'Nestled along Tirunelveli’s North Bye-Pass Road, D’PARKZ was created as an open-air retreat. Surrounded by lush greenery and cool evening breezes, it provides a quiet escape for families and friends to connect over authentic food.',
      badge: 'North Bye-Pass Sanctuary'
    },
    {
      act: 'Act II',
      title: 'Fairy-Lit Canopies',
      highlight: 'Evening Garden Ambience',
      content: 'As sunset falls, thousands of golden fairy lights illuminate outdoor tables. Whether under open night stars or inside private garden gazebos, every table offers an intimate candlelit dining experience.',
      badge: 'Candlelit Night Tables'
    },
    {
      act: 'Act III',
      title: 'Ancestral Dum Craft',
      highlight: 'Seeraga Samba & Wood Fire',
      content: 'Every dish honors Tamil culinary traditions. Handpicked small-grain Seeraga Samba rice, stone-ground Chettinad spices, and wood-fired acacia logs steam slowly inside sealed clay pots.',
      badge: 'Traditional Dum Pot'
    }
  ];

  const currentAct = storyActs[activeAct];

  return (
    <section className="relative py-10 sm:py-14 overflow-hidden px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Background Oversized Decorative Watermark Typography */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-serif text-[#C9A86A]/[0.03] uppercase tracking-widest font-normal whitespace-nowrap pointer-events-none select-none">
        D'PARKZ SANCTUARY
      </div>

      {/* Main Chapter Content Stage */}
      <div className="space-y-12 relative z-10">

        {/* Chapter Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] text-[11px] font-medium uppercase tracking-[0.25em]">
            <Sparkles className="w-3.5 h-3.5" />
            Scene I • The Outdoor Sanctuary
          </div>

          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl text-[#F8F4EC] leading-[1.05] tracking-tight relative inline-block">
            A Garden Sanctuary Under Fairy-Lit Canopies
            <StickerBadge text="Must Visit" rotate={-8} className="absolute -top-10 -right-4 sm:-right-24 hidden sm:inline-flex" />
          </h2>
        </div>

        {/* Storytelling Grid: Interactive Story Acts (7 cols) + Overlapping Photography (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left Column: Interactive Storyline Acts */}
          <div className="lg:col-span-7 space-y-6">
            {/* Act Switcher Tabs */}
            <div className="flex items-center gap-3 border-b border-[#C9A86A]/20 pb-4">
              {storyActs.map((actItem, idx) => (
                <button
                  key={actItem.act}
                  onClick={() => setActiveAct(idx)}
                  className={`px-4 py-2 rounded-full text-xs font-serif transition-all border ${
                    activeAct === idx
                      ? 'bg-[#C9A86A] text-[#071310] font-bold border-[#C9A86A] shadow-lg shadow-[#C9A86A]/20'
                      : 'bg-[#102A22]/50 text-[#F8F4EC]/75 border-white/10 hover:border-[#C9A86A]/40 hover:text-white'
                  }`}
                >
                  {actItem.act} • {actItem.title}
                </button>
              ))}
            </div>

            {/* Active Story Card */}
            <motion.div
              key={currentAct.act}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="p-8 rounded-3xl bg-[#102A22]/40 border border-[#C9A86A]/30 backdrop-blur-xl space-y-4 shadow-2xl relative overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#C9A86A] font-bold">
                  {currentAct.act} • {currentAct.highlight}
                </span>
                <span className="px-3 py-1 rounded-full bg-[#071310] border border-[#C9A86A]/30 text-[10px] text-[#C9A86A] font-semibold">
                  {currentAct.badge}
                </span>
              </div>

              <h3 className="font-display text-3xl sm:text-4xl text-[#F8F4EC]">
                {currentAct.title}
              </h3>

              <p className="text-sm sm:text-base text-[#F8F4EC]/85 font-light leading-relaxed">
                {currentAct.content}
              </p>
            </motion.div>

            {/* Editorial Key Stats Bar */}
            <div className="grid grid-cols-3 gap-6 pt-4 border-t border-[#C9A86A]/20">
              <div className="p-4 rounded-2xl bg-[#102A22]/30 border border-white/5">
                <div className="flex items-center gap-1 text-[#C9A86A]">
                  <Star className="w-4 h-4 fill-[#C9A86A]" />
                  <span className="font-serif text-3xl sm:text-4xl font-normal gold-gradient-text">4.8★</span>
                </div>
                <span className="text-[11px] text-[#F8F4EC]/65 uppercase tracking-wider block mt-1">1,480+ Reviews</span>
              </div>

              <div className="p-4 rounded-2xl bg-[#102A22]/30 border border-white/5">
                <div className="flex items-center gap-1 text-[#C9A86A]">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="font-serif text-3xl sm:text-4xl font-normal gold-gradient-text">50+</span>
                </div>
                <span className="text-[11px] text-[#F8F4EC]/65 uppercase tracking-wider block mt-1">Car Parking Space</span>
              </div>

              <div className="p-4 rounded-2xl bg-[#102A22]/30 border border-white/5">
                <div className="flex items-center gap-1 text-[#C9A86A]">
                  <Flame className="w-4 h-4" />
                  <span className="font-serif text-3xl sm:text-4xl font-normal gold-gradient-text">100%</span>
                </div>
                <span className="text-[11px] text-[#F8F4EC]/65 uppercase tracking-wider block mt-1">Fresh Spices Daily</span>
              </div>
            </div>
          </div>

          {/* Right Column: Layered Photography Composition */}
          <div className="lg:col-span-5 relative" data-cursor-text="VIEW">
            <ParallaxImage
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop"
              alt="D'PARKZ Garden Dining Atmosphere"
              height="h-[480px]"
            />

            {/* Rotated Accent Sticker */}
            <StickerBadge text="Garden Fresh" rotate={-7} className="absolute -top-5 left-6 z-20" />

            {/* Overlapping Inset Photo */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute -bottom-8 -left-8 sm:-left-12 w-48 sm:w-56 h-40 rounded-2xl overflow-hidden border-2 border-[#C9A86A]/50 shadow-2xl hidden sm:block z-10"
            >
              <img
                src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600&auto=format&fit=crop"
                alt="Dum Cooking Preparation"
                className="w-full h-full object-cover filter contrast-[1.1]"
              />
            </motion.div>

            {/* Floating Gold Establishment Seal */}
            <div className="absolute -top-6 -right-4 bg-[#071310] border border-[#C9A86A] rounded-full w-20 h-20 flex flex-col items-center justify-center text-center shadow-xl z-20">
              <Award className="w-5 h-5 text-[#C9A86A]" />
              <span className="text-[9px] font-bold gold-gradient-text uppercase tracking-widest mt-1">EST. 2018</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
