import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { PhotoBreak } from './components/PhotoBreak';
import { WorkGallery } from './components/WorkGallery';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { AboutSection } from './components/AboutSection';
import { WhyUsSection } from './components/WhyUsSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { LightboxModal } from './components/LightboxModal';
import { GALLERY_DATA, BUSINESS_INFO } from './data/detailingData';
import { GalleryItem } from './types';
import { Phone, Calendar } from 'lucide-react';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>(undefined);
  const [activeLightboxItem, setActiveLightboxItem] = useState<GalleryItem | null>(null);

  const handleOpenBooking = (serviceId?: string) => {
    setSelectedServiceId(serviceId);
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
    setSelectedServiceId(undefined);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col selection:bg-[#D4AF37]/30 selection:text-[#D4AF37]">
      {/* Top Sticky Navigation */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero onOpenBooking={() => handleOpenBooking()} />

        {/* 2. Services Section */}
        <Services onOpenBooking={handleOpenBooking} />

        {/* 3. Cinematic Full-Width Photo Break */}
        <PhotoBreak />

        {/* 4. Our Work / Portfolio Gallery */}
        <WorkGallery onOpenLightbox={(item) => setActiveLightboxItem(item)} />

        {/* 5. Before & After Transformation Slider */}
        <BeforeAfterSection />

        {/* 6. About Us Section (Placed after major visual gallery as required) */}
        <AboutSection onOpenBooking={() => handleOpenBooking()} />

        {/* 7. Why Automaniac Trust Pillars */}
        <WhyUsSection />

        {/* 8. Authentic Google Reviews Section */}
        <ReviewsSection />

        {/* 9. Location & Contact Section */}
        <ContactSection onOpenBooking={() => handleOpenBooking()} />

        {/* 10. Final Cinematic Hero CTA */}
        <FinalCTA onOpenBooking={() => handleOpenBooking()} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Quick Action Widget for Mobile/Tablet convenience */}
      <div className="fixed bottom-5 right-5 z-40 sm:hidden flex items-center space-x-2">
        <a
          id="floating-call-btn"
          href={`tel:${BUSINESS_INFO.phoneRaw}`}
          className="p-3.5 rounded-full bg-[#0A0A0A] border border-white/20 text-[#D4AF37] shadow-2xl flex items-center justify-center active:scale-95"
          aria-label="Call studio"
        >
          <Phone className="w-5 h-5" />
        </a>
        <button
          id="floating-book-btn"
          onClick={() => handleOpenBooking()}
          className="px-4 py-3 rounded-full bg-[#D4AF37] text-black font-bold text-xs uppercase tracking-widest shadow-2xl flex items-center space-x-1.5 active:scale-95 cursor-pointer"
        >
          <Calendar className="w-4 h-4" />
          <span>BOOK</span>
        </button>
      </div>

      {/* Modals */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={handleCloseBooking}
        initialServiceId={selectedServiceId}
      />

      <LightboxModal
        item={activeLightboxItem}
        items={GALLERY_DATA}
        onClose={() => setActiveLightboxItem(null)}
        onSelect={(item) => setActiveLightboxItem(item)}
        onOpenBooking={() => handleOpenBooking()}
      />
    </div>
  );
}

