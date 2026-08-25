import React from 'react';
import { MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/detailingData';

interface AboutSectionProps {
  onOpenBooking: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenBooking }) => {
  return (
    <section id="about" className="py-24 sm:py-32 bg-[#050505] relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Detailer at Work Photographic Presentation */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-sm overflow-hidden bg-black border border-white/10 shadow-2xl">
              <img
                id="about-studio-image"
                src="https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=1400&q=85"
                alt="Automaniac Detailer carefully polishing vehicle clearcoat"
                className="w-full h-[420px] sm:h-[500px] object-cover object-center brightness-80 contrast-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
              
              {/* Image Floating Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-sm bg-[#0A0A0A]/90 backdrop-blur-md border border-white/10 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded bg-white/5 text-[#D4AF37] border border-white/10">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white uppercase tracking-wider font-heading">
                      Brampton Studio
                    </div>
                    <div className="text-[11px] text-white/50">
                      18 Strathearn Ave, Unit 27B
                    </div>
                  </div>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] bg-black/80 px-2.5 py-1 rounded border border-[#D4AF37]/30">
                  In-Studio Care
                </span>
              </div>
            </div>
          </div>

          {/* About Content */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center space-x-2 text-[#D4AF37] text-[11px] font-bold tracking-[0.25em] uppercase">
              <span>OUR PHILOSOPHY</span>
            </div>

            <h2
              id="about-heading"
              className="text-3xl sm:text-5xl font-bold text-white tracking-tighter font-heading uppercase leading-[0.95]"
            >
              DETAILS MATTER.<br />
              SO DO YOU.
            </h2>

            <p
              id="about-body-text"
              className="text-base sm:text-lg text-white/70 leading-relaxed font-light"
            >
              At Automaniac Detailing Studio, we believe professional detailing is about more than making a vehicle look clean. It's about precision, care and taking pride in every surface we work on. From the first wash to the final finish, our goal is simple — deliver a result you'll notice the moment you see your car again.
            </p>

            {/* Concise studio hallmarks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-5 rounded-sm bg-[#0A0A0A] border border-white/10">
                <div className="text-xs font-bold uppercase tracking-wider text-[#D4AF37] mb-1 font-heading">
                  Dedicated Studio Bay
                </div>
                <div className="text-xs text-white/60 leading-relaxed font-light">
                  Climate-controlled indoor environment with multi-spectrum inspection lighting.
                </div>
              </div>

              <div className="p-5 rounded-sm bg-[#0A0A0A] border border-white/10">
                <div className="text-xs font-bold uppercase tracking-wider text-[#D4AF37] mb-1 font-heading">
                  Obsessive Hand Craft
                </div>
                <div className="text-xs text-white/60 leading-relaxed font-light">
                  Two-bucket safe washing, clean microfibers, and zero swirl-inducing techniques.
                </div>
              </div>
            </div>

            <div className="pt-4">
              <button
                id="about-book-cta"
                onClick={onOpenBooking}
                className="px-8 py-4 rounded-sm text-[12px] font-bold uppercase tracking-widest text-black bg-[#D4AF37] hover:bg-white transition-colors cursor-pointer"
              >
                BOOK YOUR DETAIL WITH US
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

