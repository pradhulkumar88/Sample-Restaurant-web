import React from 'react';
import { Utensils, Calendar, QrCode, Sparkles, Star, ShieldCheck, ArrowRight } from 'lucide-react';
import { SmoothScroll } from '../components/common/SmoothScroll';
import { TextMarquee } from '../components/common/TextMarquee';
import { WavyDivider } from '../components/common/WavyDivider';
import { StickerBadge } from '../components/common/StickerBadge';
import { SceneSanctuary } from '../components/home/SceneSanctuary';
import { SceneDumCraft } from '../components/home/SceneDumCraft';
import { CulinaryHorizontalShowcase } from '../components/home/CulinaryHorizontalShowcase';
import { DiningExperienceSection } from '../components/home/DiningExperienceSection';
import { DeveloperFavoriteSection } from '../components/home/DeveloperFavoriteSection';
import { GalleryGrid } from '../components/gallery/GalleryGrid';
import { SceneLoungeBooking } from '../components/home/SceneLoungeBooking';

export const HomePage = ({
  setActiveTab,
  openReservationModal,
  openQRModal,
  openEventModal,
  onReservationSuccess
}) => {
  return (
    <SmoothScroll>
      <div className="space-y-8 sm:space-y-10 pb-0">
        {/* 1. HERO SECTION — Bold oversized sticker-outline type, CRAV-inspired */}
        <section className="relative min-h-[96vh] flex items-center justify-center pt-32 pb-16 overflow-hidden px-4">
          <div className="absolute inset-0 z-0 overflow-hidden">
            <img
              src="/images/bg_enhanced.png"
              alt="D'PARKZ Luxury Garden Dining 4K"
              className="w-full h-full object-cover filter brightness-[0.75] contrast-[1.12] saturate-[1.05] animate-kenburns"
              style={{ objectPosition: 'center 32%' }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#071310]/82 via-[#071310]/28 to-[#071310]/92" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(201,168,106,0.14)_0,transparent_55%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_44%,rgba(7,19,16,0.55)_100%)]" />
          </div>

          <div className="relative z-10 w-full max-w-6xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#102A22]/80 border border-[#C9A86A]/40 text-[#C9A86A] text-[11px] font-semibold uppercase tracking-[0.25em] shadow-xl backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-[#C9A86A]" />
              Tirunelveli's Premier Garden Restaurant
            </div>

            {/* Oversized Sticker-Outline Headline */}
            <div className="relative pt-4">
              <StickerBadge text="Fresh Daily" rotate={-8} className="absolute -top-4 left-0 sm:left-6 lg:left-16 z-20 hidden sm:inline-flex" />
              <StickerBadge text="5★ Rated" rotate={7} className="absolute -top-4 right-0 sm:right-6 lg:right-16 z-20 hidden sm:inline-flex" />

              <h1 className="font-display uppercase leading-[0.86] tracking-tight text-[clamp(2.75rem,13vw,8.5rem)]">
                <span
                  className="block gold-gradient-text"
                  style={{ WebkitTextStroke: '2.5px rgba(248,244,236,0.9)' }}
                >
                  Enchanting
                </span>
                <span
                  className="block text-[#F8F4EC]"
                  style={{ WebkitTextStroke: '2.5px rgba(201,168,106,0.9)' }}
                >
                  Garden
                </span>
              </h1>
            </div>

            {/* Flanking Descriptive Blurbs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-8 max-w-3xl mx-auto pt-2">
              <p className="text-xs sm:text-sm text-[#F8F4EC]/80 font-light leading-relaxed text-left">
                Authentic Seeraga Samba Dum Biryani, slow-steamed over acacia coals and sealed in clay for every drop of flavor.
              </p>
              <p className="text-xs sm:text-sm text-[#F8F4EC]/80 font-light leading-relaxed text-left sm:text-right">
                Handcrafted mocktails and charcoal sizzlers served beneath warm fairy-lit canopies, every single evening.
              </p>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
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

        <WavyDivider />

        {/* OVERSIZED MOVING TEXT MARQUEE */}
        <TextMarquee text="D'PARKZ • TIRUNELVELI FINEST GARDEN DINING • SEERAGA SAMBA DUM BIRYANI • FAIRY LIGHT CANOPY •" />

        {/* SCENE I: THE OUTDOOR SANCTUARY */}
        <SceneSanctuary />

        <WavyDivider />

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

        <WavyDivider />

        {/* SCENE V: VISUAL EXHIBITION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 space-y-6 relative z-10">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 border-b border-[#C9A86A]/20 pb-6">
            <div className="space-y-2 relative">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] text-xs font-medium uppercase tracking-[0.2em]">
                <Sparkles className="w-3.5 h-3.5" />
                Scene III • Visual Atmosphere Exhibition
              </div>
              <h2 className="font-display text-4xl sm:text-6xl gold-gradient-text relative inline-block">
                The D'PARKZ Gallery
                <StickerBadge text="Real Moments" rotate={-6} className="absolute -top-3 -right-20 sm:-right-28 hidden sm:inline-flex" />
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

        <WavyDivider />

        {/* SCENE VI: GUEST VOICES, RESERVATION LOUNGE, LOCATION & FAQ */}
        <SceneLoungeBooking onReservationSuccess={onReservationSuccess} setActiveTab={setActiveTab} />
      </div>
    </SmoothScroll>
  );
};
