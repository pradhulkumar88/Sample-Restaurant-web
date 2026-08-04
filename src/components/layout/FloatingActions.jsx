import React, { useState, useEffect } from 'react';
import { Phone, ArrowUp, MessageSquareText } from 'lucide-react';
import { createQuickWhatsAppChatUrl } from '../../utils/whatsapp';
import { restaurantData } from '../../data/restaurantData';

export const FloatingActions = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-auto">
      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="w-11 h-11 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] flex items-center justify-center shadow-xl hover:bg-[#C9A86A] hover:text-[#071310] transition-all duration-300 hover:scale-110 active:scale-95 group backdrop-blur-md"
          aria-label="Back to top"
        >
          <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      )}

      {/* Floating Call Button */}
      <a
        href={`tel:${restaurantData.phone}`}
        className="w-11 h-11 rounded-full bg-[#102A22] text-[#F8F4EC] flex items-center justify-center shadow-xl border border-[#C9A86A]/30 hover:bg-[#12352C] transition-all duration-300 hover:scale-110 active:scale-95 group relative backdrop-blur-md"
        aria-label="Call D'PARKZ"
      >
        <Phone className="w-4 h-4 text-[#C9A86A]" />
        <span className="absolute right-14 bg-[#071310]/95 text-[#F8F4EC] text-xs font-semibold px-3 py-1.5 rounded-lg border border-[#C9A86A]/30 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-lg">
          Call {restaurantData.phone}
        </span>
      </a>

      {/* Floating WhatsApp Button */}
      <a
        href={createQuickWhatsAppChatUrl()}
        target="_blank"
        rel="noreferrer"
        className="w-13 h-13 rounded-full gold-gradient-bg text-[#071310] flex items-center justify-center shadow-2xl pulse-whatsapp border-2 border-white/30 hover:scale-110 transition-transform group relative"
        aria-label="Chat on WhatsApp"
      >
        <MessageSquareText className="w-6 h-6 text-[#071310] fill-[#071310]" />
        <span className="absolute right-16 bg-[#071310] text-[#C9A86A] border border-[#C9A86A]/40 text-xs font-bold px-3 py-1.5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-xl">
          Chat on WhatsApp 💬
        </span>
      </a>
    </div>
  );
};
