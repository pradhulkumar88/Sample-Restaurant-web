import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Moon, Users, Car, Heart, ShieldCheck } from 'lucide-react';

export const DiningExperienceSection = () => {
  const [activeExperience, setActiveExperience] = useState(0);

  const experiences = [
    {
      id: 'garden',
      title: 'Fairy-Lit Garden Canopy',
      subtitle: 'Evening Dining Under Open Stars',
      description: 'Dine in open-air garden alcoves lit by thousands of golden fairy lights with pleasant cool evening breezes.',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop',
      badge: 'Romantic & Family Favorite'
    },
    {
      id: 'indoor',
      title: 'Air-Conditioned Indoor Dining',
      subtitle: 'Cool Executive Comfort',
      description: 'Spacious climate-controlled hall designed for plush family dinners, corporate lunches, and comfortable seating.',
      image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=1200&auto=format&fit=crop',
      badge: 'Climate Controlled Luxury'
    },
    {
      id: 'parties',
      title: 'Private Celebration Lawns',
      subtitle: 'Birthdays & Reception Events',
      description: 'Dedicated party lawns with custom stage setups, buffet lines, and dedicated staff for up to 400 guests.',
      image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=1200&auto=format&fit=crop',
      badge: 'Up to 400 Guests'
    },
    {
      id: 'parking',
      title: '50+ Car Parking Ground',
      subtitle: 'Hassle-Free Arrival',
      description: 'Spacious, secure dedicated parking ground with complimentary valet service right on North Bye-Pass Road.',
      image: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=1200&auto=format&fit=crop',
      badge: 'Complimentary Valet'
    }
  ];

  const current = experiences[activeExperience];

  return (
    <section className="py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] text-xs font-medium uppercase tracking-[0.25em]">
          <Moon className="w-3.5 h-3.5" />
          The D'PARKZ Experience
        </div>
        <h2 className="font-serif text-4xl sm:text-6xl font-normal gold-gradient-text">
          Atmosphere Crafted for Every Occasion
        </h2>
        <p className="text-xs sm:text-sm text-[#F8F4EC]/80 max-w-xl mx-auto font-light leading-relaxed">
          Whether it's an intimate candlelit dinner or a festive family gathering, our spaces are designed for effortless comfort.
        </p>
      </div>

      {/* Cinematic Split Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#102A22]/30 border border-[#C9A86A]/20 rounded-3xl p-6 sm:p-10 backdrop-blur-xl">
        {/* Left Side: Interactive Experience Tabs (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          {experiences.map((exp, index) => {
            const isSelected = activeExperience === index;

            return (
              <div
                key={exp.id}
                onClick={() => setActiveExperience(index)}
                className={`p-5 rounded-2xl cursor-pointer transition-all duration-300 border ${
                  isSelected
                    ? 'bg-[#102A22] border-[#C9A86A] shadow-xl'
                    : 'bg-[#071310]/50 border-white/5 hover:border-[#C9A86A]/30'
                }`}
              >
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#C9A86A] font-bold block mb-1">
                  {exp.badge}
                </span>
                <h3 className={`font-serif text-xl font-semibold transition-colors ${
                  isSelected ? 'gold-gradient-text' : 'text-[#F8F4EC]'
                }`}>
                  {exp.title}
                </h3>
                <p className="text-xs text-[#F8F4EC]/70 mt-1 line-clamp-2 leading-relaxed">
                  {exp.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Right Side: Large Immersive Photography Display (7 cols) */}
        <div className="lg:col-span-7 relative h-[450px] rounded-2xl overflow-hidden border border-[#C9A86A]/30 shadow-2xl">
          <motion.img
            key={current.id}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            src={current.image}
            alt={current.title}
            className="w-full h-full object-cover filter brightness-[0.8] contrast-[1.08]"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#071310] via-transparent to-transparent" />

          {/* Floating Caption Card */}
          <div className="absolute bottom-6 left-6 right-6 z-10 p-4 rounded-xl bg-[#071310]/85 border border-[#C9A86A]/40 backdrop-blur-md">
            <span className="text-[10px] text-[#C9A86A] font-bold uppercase tracking-widest block">{current.subtitle}</span>
            <h4 className="font-serif text-xl font-semibold text-[#F8F4EC] mt-0.5">{current.title}</h4>
          </div>
        </div>
      </div>
    </section>
  );
};
