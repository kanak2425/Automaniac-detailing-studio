import React from 'react';
import { MapPin, Phone, Clock, Navigation, Calendar, ArrowRight, ExternalLink } from 'lucide-react';
import { BUSINESS_INFO } from '../data/detailingData';

interface ContactSectionProps {
  onOpenBooking: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenBooking }) => {
  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#050505] relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-[#D4AF37] text-[11px] font-bold tracking-[0.25em] uppercase mb-3">
            <span>LOCATION & BOOKINGS</span>
          </div>
          <h2
            id="contact-heading"
            className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tighter font-heading uppercase"
          >
            READY TO BRING BACK THE GLOSS?
          </h2>
          <p
            id="contact-supporting-text"
            className="text-base sm:text-lg text-white/60 leading-relaxed mt-3 font-light"
          >
            Visit Automaniac Detailing Studio in Brampton, Ontario.
          </p>

          {/* Quick CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <button
              id="contact-cta-book-btn"
              onClick={onOpenBooking}
              className="w-full sm:w-auto px-8 py-4 rounded-sm text-[12px] font-bold uppercase tracking-widest text-black bg-[#D4AF37] hover:bg-white transition-colors flex items-center justify-center space-x-2 cursor-pointer shadow-xl"
            >
              <Calendar className="w-4 h-4" />
              <span>BOOK YOUR DETAIL</span>
            </button>

            <a
              id="contact-cta-call-btn"
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="w-full sm:w-auto px-8 py-4 rounded-sm text-[12px] font-bold uppercase tracking-widest text-white bg-[#0A0A0A] hover:bg-white/10 border border-white/20 transition-colors flex items-center justify-center space-x-2"
            >
              <Phone className="w-4 h-4 text-[#D4AF37]" />
              <span>CALL US: {BUSINESS_INFO.phone}</span>
            </a>
          </div>
        </div>

        {/* Location & Studio Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Address & Hours Card */}
          <div className="lg:col-span-5 flex flex-col justify-between p-8 rounded-sm bg-[#0A0A0A] border border-white/10 space-y-8">
            <div className="space-y-6">
              {/* Studio Location */}
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded bg-white/5 border border-white/10 text-[#D4AF37] shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/50 mb-1">
                    Studio Address
                  </div>
                  <div className="text-base sm:text-lg font-bold text-white leading-snug font-heading">
                    {BUSINESS_INFO.address}
                  </div>
                  <div className="text-sm text-white/70">
                    {BUSINESS_INFO.cityStateZip}
                  </div>
                  <div className="text-xs text-white/40">
                    {BUSINESS_INFO.country}
                  </div>
                </div>
              </div>

              {/* Phone Direct */}
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded bg-white/5 border border-white/10 text-[#D4AF37] shrink-0 mt-0.5">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/50 mb-1">
                    Direct Phone Line
                  </div>
                  <a
                    href={`tel:${BUSINESS_INFO.phoneRaw}`}
                    className="text-lg font-bold text-[#D4AF37] hover:underline block"
                  >
                    {BUSINESS_INFO.phone}
                  </a>
                  <div className="text-xs text-white/50 mt-0.5 font-light">
                    Call or text for immediate scheduling
                  </div>
                </div>
              </div>

              {/* Studio Hours */}
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded bg-white/5 border border-white/10 text-[#D4AF37] shrink-0 mt-0.5">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/50 mb-2">
                    Studio Working Hours
                  </div>
                  <div className="space-y-1.5 text-xs sm:text-sm">
                    {BUSINESS_INFO.hours.map((h, i) => (
                      <div key={i} className="flex items-center justify-between text-white/70">
                        <span className="text-white/40">{h.days}:</span>
                        <span className="font-medium text-white/90">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Directions Action Button */}
            <a
              id="google-maps-directions-link"
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 px-4 rounded-sm text-[11px] font-bold uppercase tracking-widest text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors flex items-center justify-center space-x-2 text-center"
            >
              <Navigation className="w-4 h-4 text-[#D4AF37]" />
              <span>Open in Google Maps / Get Directions</span>
              <ExternalLink className="w-3.5 h-3.5 ml-1 text-white/40" />
            </a>
          </div>

          {/* Minimalist Location Visual Card */}
          <div className="lg:col-span-7 rounded-sm bg-[#0A0A0A] border border-white/10 overflow-hidden relative min-h-[380px] flex flex-col justify-between p-8">
            {/* Background subtle road grid styling */}
            <div className="absolute inset-0 bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:16px_16px] opacity-25" />

            <div className="relative z-10">
              <div className="inline-block px-3 py-1 rounded bg-black/80 text-[#D4AF37] border border-white/10 text-[10px] font-bold uppercase tracking-widest mb-4">
                Brampton Automotive Hub
              </div>
              <h3 className="text-2xl font-bold text-white font-heading uppercase tracking-tight mb-2">
                Convenient Studio Drop-Off
              </h3>
              <p className="text-sm text-white/70 max-w-lg leading-relaxed font-light">
                Located right off Strathearn Avenue with easy access from major Peel Region routes. Secure indoor staging and vehicle intake.
              </p>
            </div>

            {/* Location highlight badge */}
            <div className="relative z-10 pt-6">
              <div className="p-5 rounded-sm bg-[#050505]/90 backdrop-blur-md border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#D4AF37]" />
                  <div>
                    <div className="text-sm font-bold text-white uppercase tracking-tight font-heading">
                      Automaniac Detailing Studio
                    </div>
                    <div className="text-xs text-white/50">
                      Unit 27B — Strathearn Industrial Complex
                    </div>
                  </div>
                </div>
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-bold uppercase tracking-widest text-[#D4AF37] hover:text-white flex items-center space-x-1 transition-colors"
                >
                  <span>View Map Pin</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

