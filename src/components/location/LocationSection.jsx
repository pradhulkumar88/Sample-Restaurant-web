import React from 'react';
import { MapPin, Navigation, Copy, Clock, Car, Compass, Lightbulb, Phone, ShieldCheck } from 'lucide-react';
import { restaurantData } from '../../data/restaurantData';
import { useToast } from '../../context/ToastContext';

export const LocationSection = () => {
  const { showToast } = useToast();

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(restaurantData.address.fullAddress);
    showToast('Restaurant address copied to clipboard!', 'success');
  };

  return (
    <div className="space-y-12">
      {/* Header Info Banner */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] text-xs font-medium">
          <MapPin className="w-3.5 h-3.5 text-[#C9A86A]" />
          Location & Arrival Hub
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl font-normal gold-gradient-text">
          Find Us in Tirunelveli
        </h2>
        <p className="text-xs text-[#F8F4EC]/80">
          Conveniently located on North Bye-Pass Road, opposite District Science Centre.
        </p>
      </div>

      {/* Main Grid: Interactive Map + Action Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Map Embed & Directions Action (7 cols) */}
        <div className="lg:col-span-7 glass-card rounded-3xl p-4 sm:p-6 border border-[#C9A86A]/20 space-y-4 shadow-2xl">
          <div className="relative h-96 w-full rounded-2xl overflow-hidden border border-white/10 shadow-lg">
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

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            <a
              href={restaurantData.mapsDirectionsUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl gold-button text-xs font-bold uppercase tracking-[0.15em] flex items-center justify-center gap-2"
            >
              <Navigation className="w-4 h-4 text-[#071310]" />
              Get Google Maps Directions
            </a>

            <button
              onClick={handleCopyAddress}
              className="w-full sm:w-auto px-5 py-3.5 rounded-xl forest-button text-xs font-semibold flex items-center justify-center gap-2"
            >
              <Copy className="w-4 h-4 text-[#C9A86A]" />
              Copy Full Address
            </button>
          </div>
        </div>

        {/* Right Column: Parking, Hours & Landmarks (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Address Box */}
          <div className="glass-card rounded-2xl p-5 border border-[#C9A86A]/20 space-y-2">
            <div className="flex items-center gap-2 text-[#C9A86A] font-bold text-xs uppercase tracking-wider">
              <MapPin className="w-4 h-4 text-[#C9A86A]" />
              Restaurant Address
            </div>
            <p className="text-xs text-[#F8F4EC]/85 leading-relaxed">
              {restaurantData.address.fullAddress}
            </p>
          </div>

          {/* Parking Details */}
          <div className="glass-card rounded-2xl p-5 border border-[#C9A86A]/20 space-y-3">
            <div className="flex items-center gap-2 text-[#C9A86A] font-bold text-xs uppercase tracking-wider">
              <Car className="w-4 h-4 text-[#C9A86A]" />
              Parking & Valet Information
            </div>
            <ul className="space-y-1.5 text-xs text-[#F8F4EC]/80">
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C9A86A] shrink-0" />
                <span><strong>Capacity:</strong> {restaurantData.parking.capacity}</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C9A86A] shrink-0" />
                <span><strong>Valet:</strong> {restaurantData.parking.valet}</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C9A86A] shrink-0" />
                <span><strong>Fee:</strong> {restaurantData.parking.fee}</span>
              </li>
            </ul>
          </div>

          {/* Operating Hours */}
          <div className="glass-card rounded-2xl p-5 border border-[#C9A86A]/20 space-y-3">
            <div className="flex items-center gap-2 text-[#C9A86A] font-bold text-xs uppercase tracking-wider">
              <Clock className="w-4 h-4 text-[#C9A86A]" />
              Opening Hours
            </div>
            <div className="space-y-1.5 text-xs text-[#F8F4EC]/80">
              {restaurantData.workingHours.map((wh, idx) => (
                <div key={idx} className="flex justify-between border-b border-white/5 pb-1">
                  <span>{wh.days}:</span>
                  <span className="font-bold text-[#C9A86A]">{wh.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Nearby Landmarks */}
          <div className="glass-card rounded-2xl p-5 border border-[#C9A86A]/20 space-y-3">
            <div className="flex items-center gap-2 text-[#C9A86A] font-bold text-xs uppercase tracking-wider">
              <Compass className="w-4 h-4 text-[#C9A86A]" />
              Nearby Key Landmarks
            </div>
            <ul className="space-y-1 text-xs text-[#F8F4EC]/80">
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

      {/* Travel Tips Banner */}
      <div className="glass-card rounded-3xl p-6 border border-[#C9A86A]/30 bg-gradient-to-r from-[#071310] via-[#102A22]/50 to-[#071310] space-y-3">
        <div className="flex items-center gap-2 text-[#C9A86A] font-bold text-xs uppercase tracking-wider">
          <Lightbulb className="w-4 h-4 text-[#C9A86A]" />
          Visitor Travel Tips
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-[#F8F4EC]/80">
          {restaurantData.travelTips.map((tip, idx) => (
            <div key={idx} className="bg-[#071310]/60 p-3.5 rounded-xl border border-white/5 space-y-1">
              <span className="text-[10px] text-[#C9A86A] font-bold uppercase tracking-wider block">Tip #{idx + 1}</span>
              <p className="leading-relaxed">{tip}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
