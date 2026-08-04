import React, { useState, useEffect } from 'react';
import { Menu, X, Utensils, PhoneCall, Calendar, QrCode, MapPin } from 'lucide-react';
import { restaurantData } from '../../data/restaurantData';

export const Navbar = ({ activeTab, setActiveTab, openReservationModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'menu', label: 'Digital Menu' },
    { id: 'qr-menu', label: 'QR Menu', badge: 'Table' },
    { id: 'events', label: 'Events & Parties' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'reviews', label: 'Google Reviews' },
    { id: 'location', label: 'Location' }
  ];

  const handleNavClick = (id) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#071310]/85 backdrop-blur-xl border-b border-[#C9A86A]/20 py-2.5 shadow-2xl'
          : 'bg-gradient-to-b from-[#071310]/90 via-[#071310]/40 to-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 group text-left focus:outline-none"
        >
          <div className="relative overflow-hidden rounded-full p-0.5 border border-[#C9A86A]/40 group-hover:border-[#C9A86A] transition-colors shadow-lg shadow-[#C9A86A]/10">
            <img
              src="/images/logo.jpg"
              alt="D'PARKZ Logo"
              className="w-10 h-10 rounded-full object-cover group-hover:scale-105 group-hover:brightness-110 transition-all duration-300"
            />
          </div>
          <div>
            <span className="font-luxury text-xl sm:text-2xl font-bold tracking-[0.15em] gold-gradient-text block leading-none">
              D'PARKZ
            </span>
            <span className="text-[9px] uppercase tracking-[0.3em] text-[#C9A86A]/90 font-medium block mt-1">
              Garden & Fine Dining
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#102A22]/50 p-1.5 rounded-full border border-white/10 backdrop-blur-xl">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wider transition-all relative ${
                activeTab === item.id
                  ? 'bg-[#C9A86A]/15 text-[#F8F4EC] border border-[#C9A86A]/40 font-semibold shadow-inner'
                  : 'text-[#F8F4EC]/75 hover:text-[#F8F4EC] hover:bg-white/5'
              }`}
            >
              {item.label}
              {item.badge && (
                <span className="ml-1.5 px-1.5 py-0.5 text-[8px] font-bold uppercase rounded-full bg-[#C9A86A]/20 text-[#C9A86A] border border-[#C9A86A]/30">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Desktop CTA Action */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={openReservationModal}
            className="px-5 py-2.5 rounded-full gold-button text-xs font-bold tracking-wider uppercase flex items-center gap-2"
          >
            <Calendar className="w-3.5 h-3.5 text-[#071310]" />
            Reserve a Table
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={openReservationModal}
            className="px-3.5 py-1.5 rounded-full gold-button font-bold text-xs flex items-center gap-1"
          >
            <Calendar className="w-3.5 h-3.5" />
            Book
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-white/5 border border-white/10 text-slate-200 hover:text-amber-400 focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0a110e]/95 backdrop-blur-xl border-b border-amber-500/20 px-4 pt-4 pb-6 mt-3 space-y-2 animate-in slide-in-from-top duration-300">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full text-left px-4 py-3 rounded-xl font-medium text-sm flex items-center justify-between transition-colors ${
                activeTab === item.id
                  ? 'bg-amber-500/10 text-amber-300 border border-amber-500/30'
                  : 'text-slate-300 hover:bg-white/5'
              }`}
            >
              <span>{item.label}</span>
              {item.badge && (
                <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  {item.badge}
                </span>
              )}
            </button>
          ))}

          <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
            <button
              onClick={() => {
                openReservationModal();
                setMobileMenuOpen(false);
              }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-bold text-sm tracking-wide uppercase flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20"
            >
              <Calendar className="w-4 h-4" />
              Reserve a Table Online
            </button>

            <a
              href={`tel:${restaurantData.phone}`}
              className="w-full py-2.5 rounded-xl bg-white/5 text-slate-200 hover:text-amber-400 font-medium text-xs flex items-center justify-center gap-2 border border-white/10"
            >
              <PhoneCall className="w-4 h-4 text-emerald-400" />
              Call Restaurant ({restaurantData.phone})
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
