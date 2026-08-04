import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Sparkles, CheckCircle2 } from 'lucide-react';

export const ChefStorySection = () => {
  const steps = [
    {
      no: '01',
      title: 'Seeraga Samba Rice',
      desc: 'Small grain native Tamil rice known for its delicate aroma and light digestibility.'
    },
    {
      no: '02',
      title: 'Wood-Fired Dum',
      desc: 'Slow-steamed in sealed clay vessels over glowing acacia wood logs for 3 hours.'
    },
    {
      no: '03',
      title: 'Chettinad Masala',
      desc: 'Freshly roasted whole spices ground daily in traditional stone mills.'
    },
    {
      no: '04',
      title: 'Pure Farm Ghee',
      desc: 'Infused with clarified country butter for a velvety, rich luxury finish.'
    }
  ];

  return (
    <section className="py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: High Art Photography Magazine Mask (6 cols) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-6 relative"
        >
          <div className="relative rounded-3xl overflow-hidden border border-[#C9A86A]/40 shadow-2xl h-[480px] group">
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

        {/* Right Column: Magazine Storyline Steps (6 cols) */}
        <div className="lg:col-span-6 space-y-8">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] text-xs font-medium uppercase tracking-[0.2em]">
              <Flame className="w-3.5 h-3.5 text-[#C9A86A]" />
              The Culinary Craft
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-normal gold-gradient-text">
              Four Pillars of Our Dum Heritage
            </h2>
            <p className="text-xs sm:text-sm text-[#F8F4EC]/80 font-light leading-relaxed">
              We never compromise on traditional cooking methods. Every pot of biryani follows strict ancestral culinary guidelines.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {steps.map((s) => (
              <div
                key={s.no}
                className="p-5 rounded-2xl bg-[#102A22]/50 border border-[#C9A86A]/20 space-y-2 hover:border-[#C9A86A]/50 transition-colors"
              >
                <span className="font-serif text-2xl font-bold text-[#C9A86A] block">{s.no}</span>
                <h4 className="font-serif text-lg font-semibold text-[#F8F4EC]">{s.title}</h4>
                <p className="text-xs text-[#F8F4EC]/70 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
