import React, { useState, useEffect } from 'react';
import { ToastProvider } from './context/ToastContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { FloatingActions } from './components/layout/FloatingActions';
import { CustomCursor } from './components/common/CustomCursor';
import { GoldParticles } from './components/common/GoldParticles';
import { AnimatedBackground } from './components/common/AnimatedBackground';
import { Preloader } from './components/common/Preloader';

import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { MinimalQRMenu } from './components/qrmenu/MinimalQRMenu';
import { EventsPage } from './pages/EventsPage';
import { GalleryPage } from './pages/GalleryPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { LocationPage } from './pages/LocationPage';

import { ReservationForm } from './components/reservation/ReservationForm';
import { ReservationSuccessModal } from './components/reservation/ReservationSuccessModal';
import { EventBookingModal } from './components/events/EventBookingModal';
import { QRPosterModal } from './components/qrmenu/QRPosterModal';

import { getRestaurantJsonLd, getFaqJsonLd, getBreadcrumbJsonLd } from './utils/seo';
import { X, Calendar } from 'lucide-react';

function AppContent() {
  const [activeTab, setActiveTab] = useState('home');
  // Plays on every full page load/refresh (the app only mounts once per
  // browser load, so this never replays on internal tab-switch navigation).
  const [showPreloader, setShowPreloader] = useState(true);

  const handlePreloaderDone = () => {
    setShowPreloader(false);
  };

  // Modals state
  const [isReservationModalOpen, setIsReservationModalOpen] = useState(false);
  const [reservationSuccessData, setReservationSuccessData] = useState(null);

  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const [isQRModalOpen, setIsQRModalOpen] = useState(false);

  // Dynamic SEO JSON-LD injection into head
  useEffect(() => {
    // Remove existing dynamic structured data scripts if present
    document.querySelectorAll('script[data-schema="dparkz"]').forEach(el => el.remove());

    const restaurantScript = document.createElement('script');
    restaurantScript.type = 'application/ld+json';
    restaurantScript.setAttribute('data-schema', 'dparkz');
    restaurantScript.text = JSON.stringify(getRestaurantJsonLd());
    document.head.appendChild(restaurantScript);

    const faqScript = document.createElement('script');
    faqScript.type = 'application/ld+json';
    faqScript.setAttribute('data-schema', 'dparkz');
    faqScript.text = JSON.stringify(getFaqJsonLd());
    document.head.appendChild(faqScript);

    const breadcrumbScript = document.createElement('script');
    breadcrumbScript.type = 'application/ld+json';
    breadcrumbScript.setAttribute('data-schema', 'dparkz');
    breadcrumbScript.text = JSON.stringify(getBreadcrumbJsonLd(activeTab.toUpperCase()));
    document.head.appendChild(breadcrumbScript);
  }, [activeTab]);

  const handleOpenReservationModal = () => {
    setIsReservationModalOpen(true);
  };

  const handleReservationSuccess = (formData) => {
    setIsReservationModalOpen(false);
    setReservationSuccessData(formData);
  };

  const handleOpenEventModal = (eventObj = null) => {
    setSelectedEvent(eventObj);
    setIsEventModalOpen(true);
  };

  const handleOpenQRModal = () => {
    setIsQRModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#071310] text-[#F8F4EC] flex flex-col justify-start selection:bg-[#C9A86A] selection:text-black relative overflow-x-hidden">
      {/* Branded Intro Loading Sequence */}
      {showPreloader && <Preloader onDone={handlePreloaderDone} />}

      {/* Interactive Luxury Gold Cursor Ring */}
      <CustomCursor />

      {/* Floating Fairy Lights & Gold Dust Particles */}
      <GoldParticles />

      {/* Dynamic Animated Ambient Background Orbs */}
      <AnimatedBackground />

      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        openReservationModal={handleOpenReservationModal}
      />

      {/* Main Page View Renderer */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <HomePage
            setActiveTab={setActiveTab}
            openReservationModal={handleOpenReservationModal}
            openQRModal={handleOpenQRModal}
            openEventModal={handleOpenEventModal}
            onReservationSuccess={handleReservationSuccess}
          />
        )}

        {activeTab === 'menu' && <MenuPage />}

        {activeTab === 'qr-menu' && (
          <MinimalQRMenu openQRModal={handleOpenQRModal} />
        )}

        {activeTab === 'events' && (
          <EventsPage openEventModal={handleOpenEventModal} />
        )}

        {activeTab === 'gallery' && <GalleryPage />}

        {activeTab === 'reviews' && <ReviewsPage />}

        {activeTab === 'location' && <LocationPage />}
      </main>

      {/* Footer */}
      <Footer setActiveTab={setActiveTab} openReservationModal={handleOpenReservationModal} />

      {/* Floating Action Buttons */}
      <FloatingActions />

      {/* Standalone Table Reservation Modal */}
      {isReservationModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
          <div className="bg-[#0e1814] border border-amber-500/30 rounded-3xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsReservationModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 rounded-full bg-white/5 hover:bg-white/10"
              aria-label="Close Reservation Modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2 mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
                <Calendar className="w-3.5 h-3.5" />
                Online Table Reservation
              </div>
              <h3 className="font-luxury text-2xl font-bold gold-gradient-text">
                Book a Table at D'PARKZ
              </h3>
              <p className="text-xs text-slate-300">
                Select your preferred seating, date, and occasion. We'll generate your WhatsApp confirmation instantly.
              </p>
            </div>

            <ReservationForm onSuccessData={handleReservationSuccess} />
          </div>
        </div>
      )}

      {/* Reservation Success Confetti Modal */}
      <ReservationSuccessModal
        isOpen={!!reservationSuccessData}
        onClose={() => setReservationSuccessData(null)}
        reservationData={reservationSuccessData}
      />

      {/* Event Booking Modal */}
      <EventBookingModal
        isOpen={isEventModalOpen}
        onClose={() => setIsEventModalOpen(false)}
        selectedEvent={selectedEvent}
      />

      {/* Table QR Standee Printable Modal */}
      <QRPosterModal
        isOpen={isQRModalOpen}
        onClose={() => setIsQRModalOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <AppContent />
    </ToastProvider>
  );
}
