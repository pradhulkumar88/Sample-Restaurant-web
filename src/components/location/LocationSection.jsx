import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Copy, Clock, Car, Compass, Lightbulb, ShieldCheck, ExternalLink } from 'lucide-react';
import { restaurantData } from '../../data/restaurantData';
import { useToast } from '../../context/ToastContext';
import { StaggerText } from '../common/StaggerText';

export const LocationSection = () => {
  const { showToast } = useToast();

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(restaurantData.address.fullAddress);
    showToast('Restaurant address copied to clipboard!', 'success');
  };

  return (
    <div className="space-y-12 py-12">
      {/* Header Info Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] text-xs font-medium uppercase tracking-[0.25em]">
          <MapPin className="w-3.5 h-3.5 text-[#C9A86A]" />
          Scene VII • Arrival & Location Hub
        </div>
        <h2 className="font-serif text-5xl sm:text-7xl font-normal gold-gradient-text leading-tight">
          <StaggerText text="Find Us in Tirunelveli" />
        </h2>
        <p className="text-xs sm:text-base text-[#F8F4EC]/80 font-light max-w-xl mx-auto leading-relaxed">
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

        {/* Right Column: Luxury Arrival Cards (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Card 1: Restaurant Address */}
          <div className="glass-card rounded-3xl p-6 border border-[#C9A86A]/25 space-y-3 shadow-xl">
            <div className="flex items-center gap-2 text-[#C9A86A] font-bold text-xs uppercase tracking-widest">
              <MapPin className="w-4 h-4 text-[#C9A86A]" />
              Restaurant Address
            </div>
            <p className="text-xs sm:text-sm text-[#F8F4EC]/90 leading-relaxed font-light">
              {restaurantData.address.fullAddress}
            </p>
          </div>

          {/* Card 2: Parking & Valet Information */}
          <div className="glass-card rounded-3xl p-6 border border-[#C9A86A]/25 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[#C9A86A] font-bold text-xs uppercase tracking-widest">
                <Car className="w-4 h-4 text-[#C9A86A]" />
                Parking & Valet Information
              </div>
              <span className="px-3 py-1 rounded-full bg-[#102A22] border border-[#C9A86A]/30 text-[10px] text-[#C9A86A] font-bold">
                Free Valet
              </span>
            </div>
            <ul className="space-y-2 text-xs text-[#F8F4EC]/85 font-light">
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#C9A86A] shrink-0" />
                <span><strong>Capacity:</strong> {restaurantData.parking.capacity}</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#C9A86A] shrink-0" />
                <span><strong>Valet Service:</strong> {restaurantData.parking.valet}</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#C9A86A] shrink-0" />
                <span><strong>Dining Guests Fee:</strong> {restaurantData.parking.fee}</span>
              </li>
            </ul>
          </div>

          {/* Card 3: Opening Hours */}
          <div className="glass-card rounded-3xl p-6 border border-[#C9A86A]/25 space-y-4 shadow-xl">
            <div className="flex items-center gap-2 text-[#C9A86A] font-bold text-xs uppercase tracking-widest">
              <Clock className="w-4 h-4 text-[#C9A86A]" />
              Operating & Kitchen Hours
            </div>
            <div className="space-y-2 text-xs text-[#F8F4EC]/85 font-light">
              {restaurantData.workingHours.map((wh, idx) => (
                <div key={idx} className="flex justify-between border-b border-white/5 pb-2">
                  <span>{wh.days}:</span>
                  <span className="font-semibold text-[#C9A86A]">{wh.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Card 4: Nearby Key Landmarks */}
          <div className="glass-card rounded-3xl p-6 border border-[#C9A86A]/25 space-y-3 shadow-xl">
            <div className="flex items-center gap-2 text-[#C9A86A] font-bold text-xs uppercase tracking-widest">
              <Compass className="w-4 h-4 text-[#C9A86A]" />
              Nearby Key Landmarks
            </div>
            <ul className="space-y-1.5 text-xs text-[#F8F4EC]/85 font-light">
              {restaurantData.nearbyLandmarks.map((lm, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C9A86A] shrink-0" />
                  <span>{lm}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>

      {/* Visitor Travel Tips Banner */}
      <div className="glass-card rounded-3xl p-8 border border-[#C9A86A]/30 bg-gradient-to-r from-[#071310] via-[#102A22]/60 to-[#071310] space-y-4 shadow-2xl">
        <div className="flex items-center gap-2 text-[#C9A86A] font-bold text-xs uppercase tracking-widest">
          <Lightbulb className="w-4 h-4 text-[#C9A86A]" />
          Visitor Travel Tips & Guidance
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-[#F8F4EC]/85 font-light">
          {restaurantData.travelTips.map((tip, idx) => (
            <div key={idx} className="bg-[#071310]/80 p-4 rounded-2xl border border-white/10 space-y-2">
              <span className="text-[10px] text-[#C9A86A] font-bold uppercase tracking-wider block">Tip #{idx + 1}</span>
              <p className="leading-relaxed">{tip}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
