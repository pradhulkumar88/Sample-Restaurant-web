import React from 'react';
import { Utensils, Calendar, QrCode, Sparkles, Star, ShieldCheck, ArrowRight } from 'lucide-react';
import { SmoothScroll } from '../components/common/SmoothScroll';
import { TextMarquee } from '../components/common/TextMarquee';
import { SceneSanctuary } from '../components/home/SceneSanctuary';
import { SceneDumCraft } from '../components/home/SceneDumCraft';
import { CulinaryHorizontalShowcase } from '../components/home/CulinaryHorizontalShowcase';
import { DiningExperienceSection } from '../components/home/DiningExperienceSection';
import { DeveloperFavoriteSection } from '../components/home/DeveloperFavoriteSection';
import { GalleryGrid } from '../components/gallery/GalleryGrid';
import { SceneLoungeBooking } from '../components/home/SceneLoungeBooking';
import { FaqSection } from '../components/home/FaqSection';

export const HomePage = ({
  setActiveTab,
  openReservationModal,
  openQRModal,
  openEventModal,
  onReservationSuccess
}) => {
  return (
    <SmoothScroll>
      <div className="space-y-8 sm:space-y-10 pb-4">
        {/* 1. HERO SECTION (UNTOUCHED - KEPT EXACTLY AS IT IS) */}
        <section className="relative min-h-[94vh] flex items-center justify-center pt-32 pb-20 overflow-hidden px-4">
          <div className="absolute inset-0 z-0 overflow-hidden">
            <img
              src="/images/bg_enhanced.png"
              alt="D'PARKZ Luxury Garden Dining 4K"
              className="w-full h-full object-cover filter brightness-[0.55] contrast-[1.1] animate-kenburns object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#071310]/80 via-[#071310]/45 to-[#071310]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(201,168,106,0.15)_0,transparent_50%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(7,19,16,0.75)_100%)]" />
          </div>

          <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#102A22]/80 border border-[#C9A86A]/40 text-[#C9A86A] text-[11px] font-semibold uppercase tracking-[0.25em] shadow-xl backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-[#C9A86A]" />
              Tirunelveli's Premier Garden Restaurant
            </div>

            <div className="space-y-4 pt-2">
              <span className="text-xs sm:text-sm text-[#C9A86A] font-semibold uppercase tracking-[0.45em] block">
                Exquisite Taste
              </span>

              <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl font-normal text-[#F8F4EC] tracking-tight leading-[1.08] drop-shadow-2xl">
                Enchanting Garden <br />
                <span className="gold-gradient-text italic font-serif">Ambience</span>
              </h1>
            </div>

            <p className="text-sm sm:text-base text-[#F8F4EC]/85 max-w-xl mx-auto font-light leading-relaxed pt-1">
              Indulge in authentic Seeraga Samba Dum Biryani, charcoal sizzlers, and handcrafted mocktails amidst warm candlelit outdoor canopies.
            </p>

            <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={openReservationModal}
                className="w-full sm:w-auto px-8 py-4 rounded-full gold-button font-bold text-xs uppercase tracking-[0.15em] flex items-center justify-center gap-2.5"
              >
                <Calendar className="w-4 h-4 text-[#071310]" />
                Online Table Reservation
              </button>

              <button
                onClick={() => setActiveTab('menu')}
                className="w-full sm:w-auto px-8 py-4 rounded-full forest-button font-medium text-xs uppercase tracking-[0.15em] flex items-center justify-center gap-2.5"
              >
                <Utensils className="w-4 h-4 text-[#C9A86A]" />
                Explore Digital Menu
              </button>

              <button
                onClick={openQRModal}
                className="w-full sm:w-auto px-6 py-4 rounded-full forest-button text-[#C9A86A] text-xs uppercase tracking-[0.15em] flex items-center justify-center gap-2"
              >
                <QrCode className="w-4 h-4 text-[#C9A86A]" />
                Scan Table QR
              </button>
            </div>

            <div className="pt-8 flex flex-wrap items-center justify-center gap-6 sm:gap-12 text-xs text-[#F8F4EC]/75 border-t border-white/10 max-w-3xl mx-auto">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 fill-[#C9A86A] text-[#C9A86A]" />
                <span><strong className="text-white font-semibold">4.8 / 5.0 Rating</strong> (1,480+ Google Reviews)</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#C9A86A]" />
                <span><strong className="text-white font-semibold">50+ Car Parking</strong> Ground Available</span>
              </div>
            </div>
          </div>
        </section>

        {/* OVERSIZED MOVING TEXT MARQUEE */}
        <TextMarquee text="D'PARKZ • TIRUNELVELI FINEST GARDEN DINING • SEERAGA SAMBA DUM BIRYANI • FAIRY LIGHT CANOPY •" />

        {/* SCENE I: THE OUTDOOR SANCTUARY */}
        <SceneSanctuary />

        {/* SCENE II: WOOD-FIRED CULINARY CRAFT */}
        <SceneDumCraft />

        {/* SCENE III: CULINARY HORIZONTAL SCROLL ADVERTISING EXHIBITION */}
        <CulinaryHorizontalShowcase />

        {/* DEVELOPER'S FAVORITE SECTION */}
        <DeveloperFavoriteSection />

        {/* OVERSIZED MOVING TEXT MARQUEE */}
        <TextMarquee text="WOOD-FIRED DUM CRAFT • PURE FARM GHEE • CHETTINAD MASALA • CANDLELIT NIGHTS •" speed={30} />

        {/* SCENE IV: THE DINING SPACES */}
        <DiningExperienceSection />

        {/* SCENE V: VISUAL EXHIBITION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 space-y-6 relative z-10">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 border-b border-[#C9A86A]/20 pb-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] text-xs font-medium uppercase tracking-[0.2em]">
                <Sparkles className="w-3.5 h-3.5" />
                Scene III • Visual Atmosphere Exhibition
              </div>
              <h2 className="font-serif text-4xl sm:text-6xl font-normal gold-gradient-text">
                The D'PARKZ Gallery
              </h2>
            </div>

            <button
              onClick={() => setActiveTab('gallery')}
              className="px-6 py-3 rounded-full forest-button text-xs font-semibold uppercase tracking-[0.15em] flex items-center gap-2"
            >
              Explore Full Gallery <ArrowRight className="w-4 h-4 text-[#C9A86A]" />
            </button>
          </div>

          <GalleryGrid />
        </section>

        {/* SCENE VI: GUEST VOICES & RESERVATION LOUNGE */}
        <SceneLoungeBooking onReservationSuccess={onReservationSuccess} setActiveTab={setActiveTab} />

        {/* FAQ SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8">
          <FaqSection />
        </section>
      </div>
    </SmoothScroll>
  );
};
