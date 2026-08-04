import React from 'react';
import { Users, Tag, Check, CalendarCheck } from 'lucide-react';

export const EventCard = ({ event, onBook }) => {
  return (
    <div className="glass-card rounded-3xl overflow-hidden flex flex-col justify-between group hover:-translate-y-1.5 transition-all duration-500 border border-white/10 hover:border-amber-500/40">
      {/* Event Header Image */}
      <div className="relative h-56 w-full overflow-hidden bg-slate-900">
        <img
          src={event.image}
          alt={event.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1310] via-black/30 to-transparent" />

        {/* Capacity Pill */}
        <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/10 text-amber-300 font-bold text-xs flex items-center gap-1.5 shadow-lg">
          <Users className="w-3.5 h-3.5 text-amber-400" />
          {event.capacity}
        </div>

        {/* Starting Package Pill */}
        <div className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-emerald-950/90 border border-emerald-400/40 text-emerald-300 font-bold text-xs flex items-center gap-1 shadow-lg">
          <Tag className="w-3.5 h-3.5 text-emerald-400" />
          From {event.startingPackage}
        </div>

        <div className="absolute bottom-4 left-4 right-4 z-10">
          <span className="text-[10px] uppercase tracking-[0.2em] text-emerald-400 font-bold block mb-1">
            {event.tagline}
          </span>
          <h3 className="font-luxury text-xl sm:text-2xl font-bold text-white group-hover:text-amber-300 transition-colors">
            {event.title}
          </h3>
        </div>
      </div>

      {/* Event Body Description & Features */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
        <p className="text-xs text-slate-300 leading-relaxed">
          {event.description}
        </p>

        {/* Feature List */}
        <ul className="space-y-2 border-t border-white/10 pt-4 text-xs text-slate-300">
          {event.features.map((feat, idx) => (
            <li key={idx} className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                <Check className="w-2.5 h-2.5" />
              </span>
              <span>{feat}</span>
            </li>
          ))}
        </ul>

        <button
          onClick={() => onBook(event)}
          className="w-full py-3.5 rounded-2xl gold-button font-bold text-xs uppercase tracking-[0.15em] flex items-center justify-center gap-2"
        >
          <CalendarCheck className="w-4 h-4 text-[#071310]" />
          Inquire & Book Package
        </button>
      </div>
    </div>
  );
};
