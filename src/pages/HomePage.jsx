import React from 'react';
import { Utensils, Calendar, QrCode, Sparkles, Star, Flame, ShieldCheck, ArrowRight, MapPin, Heart, Clock, Award } from 'lucide-react';
import { FoodCard } from '../components/menu/FoodCard';
import { ReservationForm } from '../components/reservation/ReservationForm';
import { EventCard } from '../components/events/EventCard';
import { RatingOverview } from '../components/reviews/RatingOverview';
import { ReviewCard } from '../components/reviews/ReviewCard';
import { LocationSection } from '../components/location/LocationSection';
import { FaqSection } from '../components/home/FaqSection';
import { menuDishes } from '../data/menuData';
import { eventTypes } from '../data/eventsData';
import { reviewsList } from '../data/reviewsData';

export const HomePage = ({
  setActiveTab,
  openReservationModal,
  openQRModal,
  openEventModal,
  onReservationSuccess
}) => {
  const popularDishes = menuDishes.filter(d => d.isPopular || d.isChefSpecial).slice(0, 6);
  const featuredEvents = eventTypes.slice(0, 3);
  const featuredReviews = reviewsList.slice(0, 3);

  return (
    <div className="space-y-24 pb-20">
      {/* Luxury Cinematic Hero Banner Section */}
      <section className="relative min-h-[94vh] flex items-center justify-center pt-32 pb-20 overflow-hidden px-4">
        {/* Background Image with Crisp 4K Detail & Layered Vignette */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="/images/bg_enhanced.png"
            alt="D'PARKZ Luxury Garden Dining 4K"
            className="w-full h-full object-cover filter brightness-[0.55] contrast-[1.1] animate-kenburns object-center"
          />
          {/* Layer 1: Dark Forest Green Vertical Gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#071310]/80 via-[#071310]/45 to-[#071310]" />
          {/* Layer 2: Warm Amber Lighting Glow Overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(201,168,106,0.15)_0,transparent_50%)]" />
          {/* Layer 3: Cinematic Soft Vignette */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(7,19,16,0.75)_100%)]" />
        </div>

        {/* Hero Content with Generous Whitespace */}
        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
          {/* Top Gold Pill Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#102A22]/80 border border-[#C9A86A]/40 text-[#C9A86A] text-[11px] font-semibold uppercase tracking-[0.25em] shadow-xl backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-[#C9A86A]" />
            Tirunelveli's Premier Garden Restaurant
          </div>

          {/* Sub-Headline & Main Headline Stack */}
          <div className="space-y-4 pt-2">
            <span className="text-xs sm:text-sm text-[#C9A86A] font-semibold uppercase tracking-[0.45em] block">
              Exquisite Taste
            </span>

            <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl font-normal text-[#F8F4EC] tracking-tight leading-[1.08] drop-shadow-2xl">
              Enchanting Garden <br />
              <span className="gold-gradient-text italic font-serif">Ambience</span>
            </h1>
          </div>

          {/* Subtitle / Description */}
          <p className="text-sm sm:text-base text-[#F8F4EC]/85 max-w-xl mx-auto font-light leading-relaxed pt-1">
            Indulge in authentic Seeraga Samba Dum Biryani, charcoal sizzlers, and handcrafted mocktails amidst warm candlelit outdoor canopies.
          </p>

          {/* Luxury Action Buttons */}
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

          {/* Ratings & Proof Band */}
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

      {/* Feature Highlights Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="glass-card rounded-2xl p-6 space-y-2 border border-[#C9A86A]/20">
            <div className="w-10 h-10 rounded-xl bg-[#102A22] text-[#C9A86A] border border-[#C9A86A]/30 flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-xl font-semibold text-[#F8F4EC]">Garden Dining Canopy</h3>
            <p className="text-xs text-[#F8F4EC]/70 leading-relaxed">Illuminated fairy lights & breeze outdoor dining tables for family evening dinners.</p>
          </div>

          <div className="glass-card rounded-2xl p-6 space-y-2 border border-[#C9A86A]/20">
            <div className="w-10 h-10 rounded-xl bg-[#102A22] text-[#C9A86A] border border-[#C9A86A]/30 flex items-center justify-center">
              <Flame className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-xl font-semibold text-[#F8F4EC]">Authentic Dum Biryani</h3>
            <p className="text-xs text-[#F8F4EC]/70 leading-relaxed">Traditional Seeraga Samba rice dum biryani cooked slow over wood logs.</p>
          </div>

          <div className="glass-card rounded-2xl p-6 space-y-2 border border-[#C9A86A]/20">
            <div className="w-10 h-10 rounded-xl bg-[#102A22] text-[#C9A86A] border border-[#C9A86A]/30 flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-xl font-semibold text-[#F8F4EC]">Party & Event Lawns</h3>
            <p className="text-xs text-[#F8F4EC]/70 leading-relaxed">Custom birthday, wedding reception & corporate dining packages up to 400 guests.</p>
          </div>

          <div className="glass-card rounded-2xl p-6 space-y-2 border border-[#C9A86A]/20">
            <div className="w-10 h-10 rounded-xl bg-[#102A22] text-[#C9A86A] border border-[#C9A86A]/30 flex items-center justify-center">
              <QrCode className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-xl font-semibold text-[#F8F4EC]">Table QR Instant Menu</h3>
            <p className="text-xs text-[#F8F4EC]/70 leading-relaxed">Scan at table, explore items, and order directly to waiter via mobile.</p>
          </div>
        </div>
      </section>

      {/* Popular Dishes Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C9A86A]">Chef's Signature Picks</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal gold-gradient-text mt-1">
              Popular Dishes You Must Try
            </h2>
          </div>

          <button
            onClick={() => setActiveTab('menu')}
            className="px-5 py-2.5 rounded-full forest-button text-xs font-semibold flex items-center gap-2"
          >
            View Full Menu ({menuDishes.length} Items) <ArrowRight className="w-4 h-4 text-[#C9A86A]" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularDishes.map(dish => (
            <FoodCard key={dish.id} dish={dish} />
          ))}
        </div>
      </section>

      {/* Embedded Table Reservation Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-[#C9A86A]/30 relative overflow-hidden">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="text-center space-y-2">
              <span className="px-3.5 py-1 rounded-full bg-[#102A22] text-[#C9A86A] text-xs font-medium uppercase tracking-[0.2em] border border-[#C9A86A]/30">
                Instant Table Reservation
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-normal gold-gradient-text">
                Book Your Table at D'PARKZ
              </h2>
              <p className="text-xs text-[#F8F4EC]/80">
                Guarantee your garden outdoor table or indoor AC seating without waiting times.
              </p>
            </div>

            <ReservationForm onSuccessData={onReservationSuccess} />
          </div>
        </div>
      </section>

      {/* Event Showcase Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C9A86A]">Parties & Celebrations</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal gold-gradient-text mt-1">
              Host Your Next Special Event
            </h2>
          </div>

          <button
            onClick={() => setActiveTab('events')}
            className="px-5 py-2.5 rounded-full forest-button text-xs font-semibold flex items-center gap-2"
          >
            All Event Packages <ArrowRight className="w-4 h-4 text-[#C9A86A]" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredEvents.map(evt => (
            <EventCard key={evt.id} event={evt} onBook={openEventModal} />
          ))}
        </div>
      </section>

      {/* Google Reviews Preview Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <RatingOverview />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredReviews.map(rev => (
            <ReviewCard key={rev.id} review={rev} />
          ))}
        </div>

        <div className="text-center pt-2">
          <button
            onClick={() => setActiveTab('reviews')}
            className="px-6 py-3 rounded-full forest-button text-xs font-semibold inline-flex items-center gap-2"
          >
            Read All Customer Reviews <ArrowRight className="w-4 h-4 text-[#C9A86A]" />
          </button>
        </div>
      </section>

      {/* Google Maps Location Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <LocationSection />
      </section>

      {/* FAQ Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FaqSection />
      </section>
    </div>
  );
};
