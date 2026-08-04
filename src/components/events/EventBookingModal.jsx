import React, { useState } from 'react';
import { Sparkles, X, Send, Calendar, Users, DollarSign, MessageSquare, Phone, User } from 'lucide-react';
import { createEventInquiryWhatsAppUrl } from '../../utils/whatsapp';
import { useToast } from '../../context/ToastContext';

export const EventBookingModal = ({ isOpen, onClose, selectedEvent }) => {
  const { showToast } = useToast();

  const [formData, setFormData] = useState({
    eventType: selectedEvent ? selectedEvent.title : 'Birthday Celebration',
    fullName: '',
    phone: '',
    guests: '50 - 100 Guests',
    date: new Date().toISOString().split('T')[0],
    budget: '₹25,000 - ₹50,000',
    requirements: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.fullName.trim()) {
      showToast('Please enter your contact name', 'error');
      return;
    }

    if (!formData.phone.trim() || formData.phone.length < 10) {
      showToast('Please enter a valid phone number', 'error');
      return;
    }

    const whatsappUrl = createEventInquiryWhatsAppUrl(formData);
    showToast('Redirecting to WhatsApp event manager...', 'success');
    window.open(whatsappUrl, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
      <div className="bg-[#0e1814] border border-amber-500/30 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 rounded-full bg-white/5 hover:bg-white/10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-2 mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            Party & Event Booking
          </div>
          <h3 className="font-luxury text-2xl font-bold gold-gradient-text">
            Inquire Event Package
          </h3>
          <p className="text-xs text-slate-300">
            Tell us about your event details and receive instant package pricing via WhatsApp.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs text-slate-200">
          <div>
            <label className="text-amber-300 font-semibold block mb-1">Selected Event Type</label>
            <input
              type="text"
              readOnly
              value={formData.eventType}
              className="w-full px-4 py-2.5 rounded-xl bg-[#080d0b] border border-amber-500/30 text-amber-300 font-bold"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-slate-300 block mb-1 flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-amber-400" />
                Contact Name *
              </label>
              <input
                type="text"
                required
                placeholder="Your Name"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#080d0b] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-300 block mb-1 flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                Phone Number *
              </label>
              <input
                type="tel"
                required
                placeholder="Mobile Number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#080d0b] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-slate-300 block mb-1 flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-amber-400" />
                Expected Guests
              </label>
              <select
                value={formData.guests}
                onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#080d0b] border border-white/10 text-white focus:outline-none focus:border-amber-400"
              >
                <option value="15 - 30 Guests">15 - 30 Guests</option>
                <option value="30 - 60 Guests">30 - 60 Guests</option>
                <option value="60 - 100 Guests">60 - 100 Guests</option>
                <option value="100 - 250 Guests">100 - 250 Guests</option>
                <option value="250+ Guests">250+ Guests</option>
              </select>
            </div>

            <div>
              <label className="font-semibold text-slate-300 block mb-1 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                Target Date
              </label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#080d0b] border border-white/10 text-white focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>

          <div>
            <label className="font-semibold text-slate-300 block mb-1 flex items-center gap-1">
              <DollarSign className="w-3.5 h-3.5 text-amber-400" />
              Budget Range
            </label>
            <select
              value={formData.budget}
              onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#080d0b] border border-white/10 text-white focus:outline-none focus:border-amber-400"
            >
              <option value="Under ₹25,000">Under ₹25,000</option>
              <option value="₹25,000 - ₹50,000">₹25,000 - ₹50,000</option>
              <option value="₹50,000 - ₹1,00,000">₹50,000 - ₹1,00,000</option>
              <option value="₹1,00,000+ Luxury">₹1,00,000+ Luxury Grand Event</option>
            </select>
          </div>

          <div>
            <label className="font-semibold text-slate-300 block mb-1 flex items-center gap-1">
              <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
              Additional Requirements (Theme, Cake, Live Barbecue, DJ)
            </label>
            <textarea
              rows={3}
              placeholder="e.g. Garden fairy lights decor, outdoor stage setup, veg & non-veg buffet menu."
              value={formData.requirements}
              onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#080d0b] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-700 text-slate-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl border border-emerald-400/40"
          >
            <Send className="w-4 h-4" />
            Send Event Inquiry on WhatsApp
          </button>
        </form>
      </div>
    </div>
  );
};
