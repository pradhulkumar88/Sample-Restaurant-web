import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, MessageSquareText, Calendar, Clock, Users, MapPin, X } from 'lucide-react';
import confetti from 'canvas-confetti';
import { createReservationWhatsAppUrl } from '../../utils/whatsapp';

export const ReservationSuccessModal = ({ isOpen, onClose, reservationData }) => {
  useEffect(() => {
    if (isOpen) {
      // Trigger gold & green celebration confetti
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#d4af37', '#10b981', '#ffffff']
      });
    }
  }, [isOpen]);

  if (!isOpen || !reservationData) return null;

  const whatsappUrl = createReservationWhatsAppUrl(reservationData);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 20 }}
          className="bg-[#0e1814] border border-amber-500/30 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl relative overflow-hidden"
        >
          {/* Background Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header Icon */}
          <div className="text-center space-y-3 mb-6">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center mx-auto text-emerald-400 shadow-xl shadow-emerald-950">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h3 className="font-luxury text-2xl sm:text-3xl font-bold gold-gradient-text">
              Table Reservation Drafted!
            </h3>
            <p className="text-xs text-slate-300 max-w-xs mx-auto">
              Your table details have been prepared. Please click below to send your confirmation via WhatsApp.
            </p>
          </div>

          {/* Summary Details */}
          <div className="bg-[#12221b] border border-white/10 rounded-2xl p-4 space-y-3 mb-6 text-xs text-slate-200">
            <div className="flex justify-between items-center pb-2 border-b border-white/10">
              <span className="text-slate-400">Reservation Ref:</span>
              <span className="font-mono text-amber-400 font-bold">DPK-{Math.floor(100000 + Math.random() * 900000)}</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-amber-400 shrink-0" />
                <div>
                  <span className="text-[10px] text-slate-400 block">Guests</span>
                  <span className="font-semibold">{reservationData.guests} People</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                <div>
                  <span className="text-[10px] text-slate-400 block">Seating</span>
                  <span className="font-semibold">{reservationData.seatingPreference}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-amber-400 shrink-0" />
                <div>
                  <span className="text-[10px] text-slate-400 block">Date</span>
                  <span className="font-semibold">{reservationData.date}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                <div>
                  <span className="text-[10px] text-slate-400 block">Time</span>
                  <span className="font-semibold">{reservationData.time}</span>
                </div>
              </div>
            </div>

            {reservationData.occasion && (
              <div className="pt-2 border-t border-white/5 flex justify-between">
                <span className="text-slate-400">Occasion:</span>
                <span className="text-emerald-300 font-medium">{reservationData.occasion}</span>
              </div>
            )}
          </div>

          {/* Action CTAs */}
          <div className="space-y-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              onClick={onClose}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-700 hover:from-emerald-400 hover:to-emerald-600 text-slate-950 font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-emerald-950 border border-emerald-300/40 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <MessageSquareText className="w-5 h-5 fill-slate-950" />
              Confirm on WhatsApp
            </a>

            <button
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 font-medium text-xs border border-white/10 transition-colors"
            >
              Close Preview
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
