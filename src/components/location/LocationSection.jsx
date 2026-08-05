import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Copy, Clock, Car, Compass, Lightbulb, ShieldCheck, Sparkles, CheckCircle2, Calendar, Wind } from 'lucide-react';
import { restaurantData } from '../../data/restaurantData';
import { useToast } from '../../context/ToastContext';
import { StickerBadge } from '../common/StickerBadge';

export const LocationSection = () => {
  const { showToast } = useToast();

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(restaurantData.address.fullAddress);
    showToast('Restaurant address copied to clipboard!', 'success');
  };

  const tipIcons = [Sparkles, Calendar, Wind];

  return (
    <div className="space-y-8 py-4 sm:py-6 relative z-10">
      {/* Header Info Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] text-xs font-medium uppercase tracking-[0.25em]">
          <MapPin className="w-3.5 h-3.5 text-[#C9A86A]" />
          Scene VII • Arrival & Location Hub
        </div>
        <h2 className="font-display text-4xl sm:text-6xl gold-gradient-text leading-tight tracking-tight relative inline-block">
          Find Us in Tirunelveli
          <StickerBadge text="Easy Access" rotate={6} className="absolute -top-5 -right-6 sm:-right-16 hidden sm:inline-flex" />
        </h2>
        <p className="text-xs sm:text-base text-[#F8F4EC]/85 font-light max-w-xl mx-auto leading-relaxed">
          Conveniently located on North Bye-Pass Road, opposite District Science Centre.
        </p>
      </div>

      {/* Main Grid: Interactive Map Stage + Action Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        {/* Left Column: Interactive Map Embed (7 cols) */}
        <div className="lg:col-span-7 glass-card rounded-3xl p-6 border border-[#C9A86A]/30 space-y-6 shadow-2xl" data-cursor-text="NAVIGATE">
          <div className="relative h-[420px] w-full rounded-2xl overflow-hidden border border-white/10 shadow-lg">
            <iframe
              title="D'PARKZ Restaurant Google Map Location"
              src={restaurantData.mapsEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full filter saturate-120"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <a
              href={restaurantData.mapsDirectionsUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-full gold-button text-xs font-bold uppercase tracking-[0.15em] flex items-center justify-center gap-2.5"
            >
              <Navigation className="w-4 h-4 text-[#071310]" />
              Get Google Maps Directions
            </a>

            <button
              onClick={handleCopyAddress}
              className="w-full sm:w-auto px-6 py-4 rounded-full forest-button text-xs font-semibold uppercase tracking-[0.15em] flex items-center justify-center gap-2"
            >
              <Copy className="w-4 h-4 text-[#C9A86A]" />
              Copy Full Address
            </button>
          </div>
        </div>

        {/* Right Column: Motion Masterclass Arrival Cards (5 cols) */}
        <div className="lg:col-span-5 space-y-6">

          {/* Card 1: Restaurant Address */}
          <motion.div
            whileHover={{ y: -5, scale: 1.01 }}
            transition={{ duration: 0.3 }}
            className="glass-card rounded-3xl p-6 border border-[#C9A86A]/30 space-y-4 shadow-2xl relative overflow-hidden group"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#102A22] border border-[#C9A86A]/40 flex items-center justify-center text-[#C9A86A] shadow-md group-hover:scale-110 transition-transform">
                  <MapPin className="w-5 h-5 text-[#C9A86A]" />
                </div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9A86A]">
                  Restaurant Address
                </span>
              </div>

              <button
                onClick={handleCopyAddress}
                className="text-[10px] uppercase tracking-wider text-[#C9A86A] hover:text-white px-3 py-1 rounded-full bg-[#102A22] border border-[#C9A86A]/30 flex items-center gap-1 transition-colors"
              >
                <Copy className="w-3 h-3" /> Copy
              </button>
            </div>

            <p className="text-xs sm:text-sm text-[#F8F4EC]/90 font-light leading-relaxed pl-1">
              {restaurantData.address.fullAddress}
            </p>

            <div className="h-[2px] w-full bg-gradient-to-r from-[#C9A86A]/60 via-[#C9A86A]/20 to-transparent group-hover:from-[#C9A86A] transition-all" />
          </motion.div>

          {/* Card 2: Parking & Valet Information */}
          <motion.div
            whileHover={{ y: -5, scale: 1.01 }}
            transition={{ duration: 0.3 }}
            className="glass-card rounded-3xl p-6 border border-[#C9A86A]/30 space-y-4 shadow-2xl relative overflow-hidden group"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#102A22] border border-[#C9A86A]/40 flex items-center justify-center text-[#C9A86A] shadow-md group-hover:scale-110 transition-transform">
                  <Car className="w-5 h-5 text-[#C9A86A]" />
                </div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9A86A]">
                  Parking & Valet
                </span>
              </div>

              <span className="px-3 py-1 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[10px] text-[#C9A86A] font-bold tracking-widest uppercase shadow-sm">
                Free Valet
              </span>
            </div>

            <div className="space-y-2.5 text-xs text-[#F8F4EC]/85 font-light pt-1">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#C9A86A] shrink-0" />
                <span><strong className="text-white font-medium">Ground Capacity:</strong> {restaurantData.parking.capacity}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#C9A86A] shrink-0" />
                <span><strong className="text-white font-medium">Valet Service:</strong> {restaurantData.parking.valet}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#C9A86A] shrink-0" />
                <span><strong className="text-white font-medium">Dining Guests Fee:</strong> {restaurantData.parking.fee}</span>
              </div>
            </div>

            <div className="h-[2px] w-full bg-gradient-to-r from-[#C9A86A]/60 via-[#C9A86A]/20 to-transparent group-hover:from-[#C9A86A] transition-all" />
          </motion.div>

          {/* Card 3: Operating & Kitchen Hours */}
          <motion.div
            whileHover={{ y: -5, scale: 1.01 }}
            transition={{ duration: 0.3 }}
            className="glass-card rounded-3xl p-6 border border-[#C9A86A]/30 space-y-4 shadow-2xl relative overflow-hidden group"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#102A22] border border-[#C9A86A]/40 flex items-center justify-center text-[#C9A86A] shadow-md group-hover:scale-110 transition-transform">
                  <Clock className="w-5 h-5 text-[#C9A86A]" />
                </div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9A86A]">
                  Operating Hours
                </span>
              </div>

              <span className="px-3 py-1 rounded-full bg-emerald-950/90 border border-emerald-500/40 text-[10px] text-emerald-300 font-bold tracking-widest uppercase">
                Open Daily
              </span>
            </div>

            <div className="space-y-2.5 text-xs text-[#F8F4EC]/85 font-light pt-1">
              {restaurantData.workingHours.map((wh, idx) => (
                <div key={idx} className="flex justify-between border-b border-white/5 pb-2">
                  <span>{wh.days}:</span>
                  <span className="font-semibold text-[#C9A86A]">{wh.time}</span>
                </div>
              ))}
            </div>

            <div className="h-[2px] w-full bg-gradient-to-r from-[#C9A86A]/60 via-[#C9A86A]/20 to-transparent group-hover:from-[#C9A86A] transition-all" />
          </motion.div>

          {/* Card 4: Nearby Key Landmarks */}
          <motion.div
            whileHover={{ y: -5, scale: 1.01 }}
            transition={{ duration: 0.3 }}
            className="glass-card rounded-3xl p-6 border border-[#C9A86A]/30 space-y-4 shadow-2xl relative overflow-hidden group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#102A22] border border-[#C9A86A]/40 flex items-center justify-center text-[#C9A86A] shadow-md group-hover:scale-110 transition-transform">
                <Compass className="w-5 h-5 text-[#C9A86A]" />
              </div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9A86A]">
                Nearby Key Landmarks
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              {restaurantData.nearbyLandmarks.map((lm, idx) => (
                <div
                  key={idx}
                  className="px-3 py-2 rounded-xl bg-[#071310]/70 border border-white/10 text-xs text-[#F8F4EC]/85 flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C9A86A] shrink-0" />
                  <span className="truncate">{lm}</span>
                </div>
              ))}
            </div>

            <div className="h-[2px] w-full bg-gradient-to-r from-[#C9A86A]/60 via-[#C9A86A]/20 to-transparent group-hover:from-[#C9A86A] transition-all" />
          </motion.div>

        </div>

      </div>

      {/* Redesigned Motion Masterclass Visitor Travel Tips Banner */}
      <div className="glass-card rounded-3xl p-8 sm:p-10 border border-[#C9A86A]/40 bg-gradient-to-r from-[#071310] via-[#102A22]/70 to-[#071310] space-y-6 shadow-2xl relative overflow-hidden">
        <div className="flex items-center justify-between border-b border-[#C9A86A]/20 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#102A22] border border-[#C9A86A]/40 flex items-center justify-center text-[#C9A86A] shadow-md">
              <Lightbulb className="w-5 h-5 text-[#C9A86A]" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.25em] gold-gradient-text block">
                Visitor Travel Guidance
              </span>
              <h4 className="font-display text-2xl text-[#F8F4EC]">
                Essential Tips for Your Visit
              </h4>
            </div>
          </div>

          <span className="px-3.5 py-1 rounded-full bg-[#102A22] border border-[#C9A86A]/30 text-[10px] text-[#C9A86A] font-bold uppercase tracking-widest hidden sm:inline-block">
            Guest Advisory
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {restaurantData.travelTips.map((tip, idx) => {
            const IconComponent = tipIcons[idx % tipIcons.length];

            return (
              <motion.div
                key={idx}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="bg-[#071310]/90 p-6 rounded-2xl border border-[#C9A86A]/30 hover:border-[#C9A86A] transition-colors shadow-xl group space-y-3 relative overflow-hidden flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[10px] text-[#C9A86A] font-bold uppercase tracking-widest">
                      Tip 0{idx + 1}
                    </span>
                    <IconComponent className="w-4 h-4 text-[#C9A86A] group-hover:scale-110 transition-transform" />
                  </div>

                  <p className="text-xs sm:text-sm text-[#F8F4EC]/90 font-light leading-relaxed">
                    {tip}
                  </p>
                </div>

                <div className="h-[2px] w-full bg-gradient-to-r from-[#C9A86A]/60 via-[#C9A86A]/20 to-transparent group-hover:from-[#C9A86A] transition-all pt-2" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
