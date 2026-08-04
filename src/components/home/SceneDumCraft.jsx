import React from 'react';
import { motion } from 'framer-motion';
import { Flame, CheckCircle2 } from 'lucide-react';

export const SceneDumCraft = () => {
  const pillars = [
    {
      num: '01',
      title: 'Seeraga Samba Grain',
      desc: 'Small-grained native Tamil rice selected for its aromatic fragrance and light digestion.'
    },
    {
      num: '02',
      title: 'Acacia Wood Dum',
      desc: 'Sealed clay vessels slow-steamed over acacia wood logs for 3 hours.'
    },
    {
      num: '03',
      title: 'Stone-Ground Masala',
      desc: 'Whole Chettinad spices roasted and ground daily in traditional granite stone mills.'
    },
    {
      num: '04',
      title: 'Country Farm Ghee',
      desc: 'Finished with clarified country butter for a velvety, rich luxury mouthfeel.'
    }
  ];

  return (
    <section className="py-32 overflow-hidden px-4 sm:px-8 max-w-7xl mx-auto space-y-16">
      {/* Chapter Title */}
      <div className="space-y-3 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] text-[11px] font-medium uppercase tracking-[0.25em]">
          <Flame className="w-3.5 h-3.5 text-[#C9A86A]" />
          Scene II • Wood-Fired Culinary Craft
        </div>
        <h2 className="font-serif text-5xl sm:text-7xl font-normal gold-gradient-text leading-tight">
          The Art of Slow Dum Preparation
        </h2>
        <p className="text-sm sm:text-base text-[#F8F4EC]/75 font-light leading-relaxed">
          We preserve ancestral cooking techniques. Every pot of biryani is sealed with dough and slow-steamed to lock in aroma and moisture.
        </p>
      </div>

      {/* Asymmetrical Composition with Image Mask */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: High-Fashion Photography Mask (6 Cols) */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6 relative"
        >
          <div className="relative rounded-3xl overflow-hidden border border-[#C9A86A]/40 shadow-2xl h-[460px] group [clip-path:polygon(0_0,100%_4%,96%_100%,0_96%)]">
            <img
              src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=1000&auto=format&fit=crop"
              alt="Seeraga Samba Dum Biryani Craft"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter contrast-[1.1] brightness-[0.85]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071310] via-transparent to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-[#071310]/85 border border-[#C9A86A]/30 backdrop-blur-md">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#C9A86A] font-bold block mb-1">
                Wood-Fired Secret Recipe
              </span>
              <h3 className="font-serif text-2xl font-normal text-[#F8F4EC]">
                The Legend of D'PARKZ Dum Biryani
              </h3>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Editorial Pillars List (6 Cols) */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {pillars.map((p) => (
            <div
              key={p.num}
              className="p-6 rounded-2xl bg-[#102A22]/40 border border-[#C9A86A]/20 hover:border-[#C9A86A]/60 transition-colors space-y-2"
            >
              <span className="font-serif text-3xl font-bold text-[#C9A86A] block">{p.num}</span>
              <h4 className="font-serif text-xl font-semibold text-[#F8F4EC]">{p.title}</h4>
              <p className="text-xs text-[#F8F4EC]/70 leading-relaxed font-light">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
