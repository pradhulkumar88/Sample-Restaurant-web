import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Award, Utensils, HeartHandshake } from 'lucide-react';
import { restaurantData } from '../../data/restaurantData';

export const AboutSection = () => {
  return (
    <section className="py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

        {/* Left Column: Editorial Storytelling (7 Cols) */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, cubicBezier: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 space-y-8"
        >
          {/* Subtle Category Tagline */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] text-[11px] font-medium uppercase tracking-[0.25em]">
            <Sparkles className="w-3.5 h-3.5 text-[#C9A86A]" />
            Our Culinary Heritage & Garden Vision
          </div>

          {/* Large Editorial Headline */}
          <h2 className="font-serif text-4xl sm:text-6xl font-normal text-[#F8F4EC] leading-[1.12] tracking-tight">
            Where Tirunelveli Tradition Meets <br />
            <span className="gold-gradient-text italic font-serif">Enchanting Garden Elegance.</span>
          </h2>

          {/* Paragraphs with Drop-Cap */}
          <div className="space-y-4 text-sm sm:text-base text-[#F8F4EC]/80 font-light leading-relaxed">
            <p className="first-letter:text-4xl first-letter:font-serif first-letter:text-[#C9A86A] first-letter:mr-2 first-letter:float-left">
              Founded with a passion for traditional wood-fired dum cooking and lush outdoor hospitality, D'PARKZ has established itself as Tirunelveli's premier dining destination. Nestled on North Bye-Pass Road, our garden canopy provides a tranquil sanctuary under fairy lights away from city hustle.
            </p>
            <p>
              Every dish is crafted using handpicked native Seeraga Samba rice, freshly ground Chettinad spices, and charcoal tandoor grilling techniques passed down through generations.
            </p>
          </div>

          {/* Editorial Key Stats Grid */}
          <div className="grid grid-cols-3 gap-6 pt-4 border-t border-[#C9A86A]/20">
            <div>
              <span className="font-serif text-3xl sm:text-4xl font-bold gold-gradient-text block">4.8★</span>
              <span className="text-[11px] text-[#F8F4EC]/60 uppercase tracking-wider block mt-1">1,480+ Google Reviews</span>
            </div>
            <div>
              <span className="font-serif text-3xl sm:text-4xl font-bold gold-gradient-text block">50+</span>
              <span className="text-[11px] text-[#F8F4EC]/60 uppercase tracking-wider block mt-1">Car Parking Capacity</span>
            </div>
            <div>
              <span className="font-serif text-3xl sm:text-4xl font-bold gold-gradient-text block">100%</span>
              <span className="text-[11px] text-[#F8F4EC]/60 uppercase tracking-wider block mt-1">Authentic Ingredients</span>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Layered Overlapping Image Composition (5 Cols) */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.2, cubicBezier: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 relative"
        >
          {/* Main Large Portrait Image */}
          <div className="relative rounded-3xl overflow-hidden border border-[#C9A86A]/30 shadow-2xl group">
            <img
              src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1000&auto=format&fit=crop"
              alt="D'PARKZ Dum Biryani Preparation"
              loading="lazy"
              className="w-full h-[450px] object-cover group-hover:scale-105 transition-transform duration-700 filter contrast-[1.08] brightness-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071310] via-transparent to-transparent" />
          </div>

          {/* Overlapping Inset Floating Card */}
          <div className="absolute -bottom-8 -left-8 sm:-left-10 bg-[#102A22]/90 backdrop-blur-xl border border-[#C9A86A]/40 rounded-2xl p-5 shadow-2xl max-w-[240px] space-y-2 hidden sm:block">
            <div className="w-8 h-8 rounded-full bg-[#C9A86A]/20 flex items-center justify-center text-[#C9A86A]">
              <Utensils className="w-4 h-4" />
            </div>
            <h4 className="font-serif text-base font-semibold text-[#F8F4EC]">Wood-Fired Dum Craft</h4>
            <p className="text-[11px] text-[#F8F4EC]/75 leading-relaxed">
              Cooked slow over charcoal logs for unmatched aroma & flavor depth.
            </p>
          </div>

          {/* Top Decorative Floating Gold Badge */}
          <div className="absolute -top-6 -right-4 bg-[#071310] border border-[#C9A86A]/50 rounded-full w-20 h-20 flex flex-col items-center justify-center text-center shadow-xl animate-pulse">
            <Award className="w-5 h-5 text-[#C9A86A]" />
            <span className="text-[9px] font-bold gold-gradient-text uppercase tracking-widest mt-1">Est. 2018</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
