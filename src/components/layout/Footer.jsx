import React, { useRef } from 'react';
import { Utensils, MapPin, Phone, Mail, Clock, Navigation, Star, Globe } from 'lucide-react';
import { restaurantData } from '../../data/restaurantData';
import { FooterIngredients } from './FooterIngredients';
import { LogoSticker } from '../common/LogoSticker';

export const Footer = ({ setActiveTab, openReservationModal }) => {
  const footerRef = useRef(null);

  return (
    <footer ref={footerRef} className="bg-[#050907] border-t border-amber-500/20 text-slate-300 pt-8 pb-44 sm:pb-64 relative overflow-hidden">
      {/* Glow decorative backdrop */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-emerald-900/10 rounded-full blur-3xl pointer-events-none" />

      {/* Closing Brand Signature Seal */}
      <LogoSticker rotate={-7} className="absolute top-4 right-4 sm:right-10 z-20 hidden sm:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand & About */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo.jpg"
                alt="D'PARKZ Logo"
                className="w-10 h-10 rounded-full object-cover border border-amber-400/50 shadow-md"
              />
              <span className="font-luxury text-2xl font-bold tracking-wider gold-gradient-text">
                D'PARKZ
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {restaurantData.description}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={restaurantData.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-amber-400 hover:bg-amber-500 hover:text-slate-950 transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a
                href={restaurantData.socials.facebook}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-amber-400 hover:bg-amber-500 hover:text-slate-950 transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.592 0 9 1.583 9 4.615V8z"/></svg>
              </a>
              <a
                href={restaurantData.socials.google}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-amber-400 hover:bg-amber-500 hover:text-slate-950 transition-colors"
                aria-label="Google Reviews"
              >
                <Star className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-display text-[#C9A86A] text-sm tracking-[0.1em] uppercase border-b border-[#C9A86A]/20 pb-2">
              Explore D'PARKZ
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => setActiveTab('menu')} className="hover:text-[#C9A86A] transition-colors text-[#F8F4EC]/80">
                  Digital Food Menu
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('qr-menu')} className="hover:text-[#C9A86A] transition-colors text-[#F8F4EC]/80">
                  Table Side QR Menu
                </button>
              </li>
              <li>
                <button onClick={openReservationModal} className="hover:text-[#C9A86A] transition-colors text-[#F8F4EC]/80">
                  Online Table Reservation
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('events')} className="hover:text-[#C9A86A] transition-colors text-[#F8F4EC]/80">
                  Party & Event Booking
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('gallery')} className="hover:text-[#C9A86A] transition-colors text-[#F8F4EC]/80">
                  Restaurant Photo Gallery
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('reviews')} className="hover:text-[#C9A86A] transition-colors text-[#F8F4EC]/80">
                  Google Customer Reviews
                </button>
              </li>
            </ul>
          </div>

          {/* Working Hours */}
          <div className="space-y-4">
            <h4 className="font-display text-[#C9A86A] text-sm tracking-[0.1em] uppercase border-b border-[#C9A86A]/20 pb-2">
              Opening Hours
            </h4>
            <div className="space-y-3 text-xs">
              {restaurantData.workingHours.map((wh, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#C9A86A] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-medium text-[#F8F4EC] block">{wh.days}</span>
                    <span className="text-[#C9A86A] font-semibold">{wh.time}</span>
                  </div>
                </div>
              ))}
              <div className="pt-2">
                <span className="inline-block px-3 py-1 rounded-full bg-[#102A22] border border-[#C9A86A]/30 text-[#C9A86A] text-[10px] font-semibold">
                  Open 7 Days a Week
                </span>
              </div>
            </div>
          </div>

          {/* Contact & Directions */}
          <div className="space-y-4">
            <h4 className="font-display text-[#C9A86A] text-sm tracking-[0.1em] uppercase border-b border-[#C9A86A]/20 pb-2">
              Visit Us
            </h4>
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C9A86A] shrink-0 mt-0.5" />
                <span className="text-[#F8F4EC]/80">{restaurantData.address.fullAddress}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C9A86A] shrink-0" />
                <a href={`tel:${restaurantData.phone}`} className="hover:text-[#C9A86A] transition-colors text-[#F8F4EC]/80">
                  {restaurantData.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C9A86A] shrink-0" />
                <a href={`mailto:${restaurantData.email}`} className="hover:text-[#C9A86A] transition-colors text-[#F8F4EC]/80">
                  {restaurantData.email}
                </a>
              </div>
              <div className="pt-1">
                <a
                  href={restaurantData.mapsDirectionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl forest-button text-xs font-semibold"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#C9A86A]" />
                  Get Google Maps Directions
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* SEO Target Keywords Footer Band */}
        <div className="pt-8 pb-6 border-t border-white/10 text-center">
          <p className="text-[11px] text-slate-500 max-w-4xl mx-auto leading-relaxed">
            <span className="text-amber-500/70 font-semibold uppercase tracking-wider block mb-1">
              Top Search Keywords Tirunelveli
            </span>
            Best Restaurant in Tirunelveli • Family Restaurant in Tirunelveli • Best Biryani in Tirunelveli • Chinese Restaurant Tirunelveli • Restaurant Near Tirunelveli • Garden Restaurant Tirunelveli • Traditional Restaurant Tirunelveli • Online Table Booking Tirunelveli
          </p>
        </div>

        {/* Copyright */}
        <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} D'PARKZ Restaurant. All Rights Reserved.</p>
          <p className="text-[11px] text-slate-600">
            Crafted for Five-Star Culinary Experience & Production Excellence.
          </p>
        </div>
      </div>

      {/* Mouse-Reactive Garden Ingredients */}
      <FooterIngredients containerRef={footerRef} />
    </footer>
  );
};
