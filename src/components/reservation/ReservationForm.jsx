import React, { useState } from 'react';
import { Calendar, Clock, Users, Sparkles, Send, Heart, User, Phone, Mail, MessageSquare } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export const ReservationForm = ({ onSuccessData }) => {
  const { showToast } = useToast();

  const todayStr = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    date: todayStr,
    time: '19:30',
    guests: '4',
    seatingPreference: 'Garden Dining (Outdoor)',
    occasion: 'Family Dinner',
    specialRequests: ''
  });

  const timeSlots = [
    '12:00 PM', '12:30 PM', '01:00 PM', '01:30 PM', '02:00 PM',
    '07:00 PM', '07:30 PM', '08:00 PM', '08:30 PM', '09:00 PM', '09:30 PM', '10:00 PM'
  ];

  const seatingOptions = [
    { id: 'Garden Dining (Outdoor)', label: 'Garden Dining (Outdoor)', desc: 'Illuminated fairy light outdoor tables' },
    { id: 'Indoor AC Hall', label: 'Indoor AC Hall', desc: 'Plush air-conditioned family seating' },
    { id: 'Private Gazebo Hut', label: 'Private Gazebo Hut', desc: 'Cozy private hut for intimate groups' }
  ];

  const occasionOptions = [
    'Birthday',
    'Anniversary',
    'Family Dinner',
    'Business Meeting',
    'Friends Gathering',
    'Other'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.fullName.trim()) {
      showToast('Please enter your full name', 'error');
      return;
    }

    if (!formData.phone.trim() || formData.phone.length < 10) {
      showToast('Please enter a valid 10-digit phone number', 'error');
      return;
    }

    showToast('Reservation details generated successfully!', 'success');
    onSuccessData(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Name, Phone, Email */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="text-xs font-semibold text-amber-300 block mb-1.5 flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-amber-400" />
            Full Name *
          </label>
          <input
            type="text"
            name="fullName"
            required
            placeholder="e.g. Anand Subramanian"
            value={formData.fullName}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-[#0a1410] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 text-sm transition-colors"
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-amber-300 block mb-1.5 flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-emerald-400" />
            Mobile Number *
          </label>
          <input
            type="tel"
            name="phone"
            required
            placeholder="e.g. 9876543210"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-[#0a1410] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 text-sm transition-colors"
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1.5 flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5 text-slate-400" />
            Email Address (Optional)
          </label>
          <input
            type="email"
            name="email"
            placeholder="anand@example.com"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-[#0a1410] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 text-sm transition-colors"
          />
        </div>
      </div>

      {/* Date, Time, Guest Count */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="text-xs font-semibold text-amber-300 block mb-1.5 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-amber-400" />
            Reservation Date *
          </label>
          <input
            type="date"
            name="date"
            min={todayStr}
            required
            value={formData.date}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-[#0a1410] border border-white/10 text-white focus:outline-none focus:border-amber-400 text-sm transition-colors"
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-amber-300 block mb-1.5 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-emerald-400" />
            Time Slot *
          </label>
          <select
            name="time"
            value={formData.time}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-[#0a1410] border border-white/10 text-white focus:outline-none focus:border-amber-400 text-sm transition-colors"
          >
            {timeSlots.map((slot) => (
              <option key={slot} value={slot} className="bg-[#0b1310] text-white">
                {slot}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-xs font-semibold text-amber-300 block mb-1.5 flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-amber-400" />
            Number of Guests *
          </label>
          <select
            name="guests"
            value={formData.guests}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-[#0a1410] border border-white/10 text-white focus:outline-none focus:border-amber-400 text-sm transition-colors"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20].map((num) => (
              <option key={num} value={num} className="bg-[#0b1310] text-white">
                {num} {num === 1 ? 'Guest' : 'Guests'}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Seating Preference Options */}
      <div>
        <label className="text-xs font-semibold text-amber-300 block mb-2">
          Seating Preference *
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {seatingOptions.map((opt) => (
            <label
              key={opt.id}
              className={`p-3.5 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                formData.seatingPreference === opt.id
                  ? 'bg-emerald-950/60 border-emerald-400 text-white shadow-lg shadow-emerald-950'
                  : 'bg-[#0a1410] border-white/10 text-slate-300 hover:border-white/20'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold text-amber-300">{opt.label}</span>
                <input
                  type="radio"
                  name="seatingPreference"
                  value={opt.id}
                  checked={formData.seatingPreference === opt.id}
                  onChange={handleChange}
                  className="accent-amber-400"
                />
              </div>
              <span className="text-[10px] text-slate-400">{opt.desc}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Occasion Selection */}
      <div>
        <label className="text-xs font-semibold text-amber-300 block mb-2 flex items-center gap-1.5">
          <Heart className="w-3.5 h-3.5 text-rose-400" />
          Occasion / Celebration
        </label>
        <div className="flex flex-wrap gap-2">
          {occasionOptions.map((occ) => (
            <button
              type="button"
              key={occ}
              onClick={() => setFormData(prev => ({ ...prev, occasion: occ }))}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                formData.occasion === occ
                  ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                  : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
              }`}
            >
              {occ}
            </button>
          ))}
        </div>
      </div>

      {/* Special Requests */}
      <div>
        <label className="text-xs font-semibold text-slate-300 block mb-1.5 flex items-center gap-1.5">
          <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
          Special Requests / Dietary Preferences (Optional)
        </label>
        <textarea
          name="specialRequests"
          rows={3}
          placeholder="e.g. Need high chair for toddler, extra spicy biryani, or quiet garden table corner."
          value={formData.specialRequests}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-xl bg-[#0a1410] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 text-sm transition-colors"
        />
      </div>

      {/* Submit CTA */}
      <button
        type="submit"
        className="w-full py-4 rounded-2xl gold-button font-bold text-xs uppercase tracking-[0.15em] flex items-center justify-center gap-2"
      >
        <Sparkles className="w-4 h-4 text-[#071310]" />
        Reserve Table & Confirm on WhatsApp
        <Send className="w-3.5 h-3.5 text-[#071310] ml-1" />
      </button>
    </form>
  );
};
