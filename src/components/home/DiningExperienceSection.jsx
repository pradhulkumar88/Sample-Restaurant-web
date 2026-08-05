import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Moon, Users, Car, Heart, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { StickerBadge } from '../common/StickerBadge';

export const DiningExperienceSection = () => {
  const [activeTab, setActiveTab] = useState(0);

  const experiences = [
    {
      id: 'garden',
      num: '01',
      title: 'Fairy-Lit Garden Canopy',
      subtitle: 'Evening Dining Under Open Stars',
      description: 'Dine in open-air garden alcoves lit by thousands of golden fairy lights with pleasant cool evening breezes.',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop',
      badge: 'Romantic & Family Favorite',
      perks: ['Open-air canopy', 'Candlelit tables', 'Cool evening breeze']
    },
    {
      id: 'indoor',
      num: '02',
      title: 'Air-Conditioned Indoor Dining',
      subtitle: 'Cool Executive Comfort',
      description: 'Spacious climate-controlled hall designed for plush family dinners, corporate lunches, and comfortable seating.',
      image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=1200&auto=format&fit=crop',
      badge: 'Climate Controlled Luxury',
      perks: ['Climate controlled', 'Executive seating', 'Family hall']
    },
    {
      id: 'parties',
      num: '03',
      title: 'Private Celebration Lawns',
      subtitle: 'Birthdays & Reception Events',
      description: 'Dedicated party lawns with custom stage setups, buffet lines, and dedicated staff for up to 400 guests.',
      image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=1200&auto=format&fit=crop',
      badge: 'Up to 400 Guests',
      perks: ['Custom stage setup', 'Buffet service', 'Dedicated staff']
    },
    {
      id: 'parking',
      num: '04',
      title: '50+ Car Parking Ground',
      subtitle: 'Hassle-Free Arrival',
      description: 'Spacious, secure dedicated parking ground with complimentary valet service right on North Bye-Pass Road.',
      image: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=1200&auto=format&fit=crop',
      badge: 'Complimentary Valet',
      perks: ['Valet service', 'Direct highway access', 'Secure ground']
    }
  ];

  return (
    <section className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
      {/* Chapter Intro Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4 relative">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] text-xs font-medium uppercase tracking-[0.25em]">
          <Moon className="w-3.5 h-3.5" />
          Scene IV • Atmospheric Spaces
        </div>
        <h2 className="font-display text-4xl sm:text-6xl gold-gradient-text leading-tight tracking-tight relative inline-block">
          Atmosphere Crafted for Every Occasion
          <StickerBadge text="Cozy Nights" rotate={-8} className="absolute -top-4 -right-16 sm:-right-24 hidden sm:inline-flex" />
        </h2>
        <p className="text-sm sm:text-base text-[#F8F4EC]/80 max-w-xl mx-auto font-light leading-relaxed">
          Whether it's an intimate candlelit dinner or a festive family gathering, our outdoor and indoor spaces are designed for effortless comfort.
        </p>
      </div>

      {/* Interactive Experience Showcase Grid of Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {experiences.map((exp, index) => (
          <motion.div
            key={exp.id}
            whileHover={{ y: -8, scale: 1.01 }}
            transition={{ duration: 0.4 }}
            data-cursor-text="DISCOVER"
            onClick={() => setActiveTab(index)}
            className="glass-card rounded-3xl overflow-hidden border border-[#C9A86A]/25 relative shadow-2xl flex flex-col justify-between cursor-pointer group h-[440px]"
          >
            {/* Background High-Res Photo with Dark Overlay */}
            <div className="absolute inset-0 z-0 overflow-hidden">
              <img
                src={exp.image}
                alt={exp.title}
                loading="lazy"
                className="w-full h-full object-cover filter contrast-[1.08] brightness-[0.65] group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071310] via-[#071310]/50 to-transparent" />
            </div>

            {/* Top Badge & Number */}
            <div className="relative z-10 p-6 sm:p-8 flex items-center justify-between">
              <span className="px-3.5 py-1.5 rounded-full bg-[#071310]/85 border border-[#C9A86A]/40 text-[#C9A86A] text-[10px] font-bold uppercase tracking-widest backdrop-blur-md">
                {exp.badge}
              </span>
              <span className="font-serif text-3xl font-bold text-[#C9A86A]">
                {exp.num}
              </span>
            </div>

            {/* Bottom Card Storytelling Content */}
            <div className="relative z-10 p-6 sm:p-8 space-y-4 bg-gradient-to-t from-[#071310] via-[#071310]/80 to-transparent pt-12">
              <span className="text-[10px] text-[#C9A86A] uppercase tracking-[0.25em] font-bold block">
                {exp.subtitle}
              </span>

              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl sm:text-3xl text-[#F8F4EC] group-hover:gold-gradient-text transition-colors">
                  {exp.title}
                </h3>
                <span className="w-9 h-9 rounded-full bg-[#C9A86A]/20 border border-[#C9A86A] flex items-center justify-center text-[#C9A86A] group-hover:bg-[#C9A86A] group-hover:text-[#071310] transition-colors shrink-0">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>

              <p className="text-xs sm:text-sm text-[#F8F4EC]/80 font-light leading-relaxed">
                {exp.description}
              </p>

              {/* Perks List */}
              <div className="pt-2 flex flex-wrap gap-2">
                {exp.perks.map((perk, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] text-[#F8F4EC]/70"
                  >
                    • {perk}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
