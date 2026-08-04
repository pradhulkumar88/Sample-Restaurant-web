import React from 'react';
import { Sparkles, Calendar, PartyPopper } from 'lucide-react';
import { EventCard } from '../components/events/EventCard';
import { eventTypes } from '../data/eventsData';

export const EventsPage = ({ openEventModal }) => {
  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      {/* Header Title */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] text-xs font-medium">
          <PartyPopper className="w-3.5 h-3.5 text-[#C9A86A]" />
          Parties, Banquets & Gatherings
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-normal gold-gradient-text">
          Host Unforgettable Celebrations
        </h1>
        <p className="text-xs text-[#F8F4EC]/80">
          From intimate birthday garden bashes to grand wedding receptions & corporate banquets, we tailor every detail.
        </p>
      </div>

      {/* Grid of Events */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {eventTypes.map(event => (
          <EventCard key={event.id} event={event} onBook={openEventModal} />
        ))}
      </div>
    </div>
  );
};
