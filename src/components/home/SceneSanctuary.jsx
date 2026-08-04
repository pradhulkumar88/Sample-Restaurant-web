import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Award } from 'lucide-react';

export const SceneSanctuary = () => {
  return (
    <section className="relative py-32 overflow-hidden px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Background Oversized Decorative Serif Typography */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[16vw] font-serif text-[#C9A86A]/[0.03] uppercase tracking-widest font-normal whitespace-nowrap pointer-events-none select-none">
        D'PARKZ EST. 2018
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">

        {/* Left Editorial Text & Drop-Cap Storytelling (7 Cols) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] text-[11px] font-medium uppercase tracking-[0.25em]">
            <Sparkles className="w-3.5 h-3.5" />
            Scene I • The Outdoor Sanctuary
          </div>

          <h2 className="font-serif text-5xl sm:text-7xl font-normal text-[#F8F4EC] leading-[1.08] tracking-tight">
            A Garden Sanctuary under <br />
            <span className="gold-gradient-text italic font-serif">Fairy-Lit Canopies.</span>
          </h2>

          <div className="space-y-4 text-base sm:text-lg text-[#F8F4EC]/85 font-light leading-relaxed">
            <p className="first-letter:text-5xl first-letter:font-serif first-letter:text-[#C9A86A] first-letter:mr-3 first-letter:float-left">
              Nestled along Tirunelveli's North Bye-Pass Road, D'PARKZ is an open-air retreat designed around lush greenery, candlelit outdoor tables, and aromatic wood-fire cooking. Away from traffic noise, our garden canopy offers a peaceful space for family dinners and evening gatherings.
            </p>
            <p className="text-sm text-[#F8F4EC]/70">
              Every dish is prepared using handpicked Tamil Seeraga Samba rice, freshly ground Chettinad spices, and traditional clay-pot wood dum methods.
            </p>
          </div>

          {/* Key Facts Stat Bar */}
          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#C9A86A]/20">
            <div>
              <span className="font-serif text-4xl sm:text-5xl font-normal gold-gradient-text block">4.8★</span>
              <span className="text-[11px] text-[#F8F4EC]/60 uppercase tracking-widest block mt-1">1,480+ Google Reviews</span>
            </div>
            <div>
              <span className="font-serif text-4xl sm:text-5xl font-normal gold-gradient-text block">50+</span>
              <span className="text-[11px] text-[#F8F4EC]/60 uppercase tracking-widest block mt-1">Car Parking Space</span>
            </div>
            <div>
              <span className="font-serif text-4xl sm:text-5xl font-normal gold-gradient-text block">100%</span>
              <span className="text-[11px] text-[#F8F4EC]/60 uppercase tracking-widest block mt-1">Fresh Spices Daily</span>
            </div>
          </div>
        </motion.div>

        {/* Right Asymmetrical Layered Photography Composition (5 Cols) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 relative"
        >
          {/* Main Large Portrait Frame */}
          <div className="relative rounded-3xl overflow-hidden border border-[#C9A86A]/40 shadow-2xl h-[480px] group">
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop"
              alt="D'PARKZ Garden Dining Atmosphere"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter contrast-[1.08] brightness-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071310] via-transparent to-transparent" />
          </div>

          {/* Overlapping Inset Secondary Image */}
          <div className="absolute -bottom-8 -left-8 sm:-left-12 w-48 sm:w-56 h-40 rounded-2xl overflow-hidden border-2 border-[#C9A86A]/50 shadow-2xl hidden sm:block">
            <img
              src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600&auto=format&fit=crop"
              alt="Dum Cooking Preparation"
              className="w-full h-full object-cover filter contrast-[1.1]"
            />
          </div>

          {/* Floating Gold Seal */}
          <div className="absolute -top-6 -right-4 bg-[#071310] border border-[#C9A86A] rounded-full w-20 h-20 flex flex-col items-center justify-center text-center shadow-xl">
            <Award className="w-5 h-5 text-[#C9A86A]" />
            <span className="text-[9px] font-bold gold-gradient-text uppercase tracking-widest mt-1">EST. 2018</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
