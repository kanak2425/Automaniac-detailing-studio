import React from 'react';
import { ArrowRight } from 'lucide-react';

interface FinalCTAProps {
  onOpenBooking: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenBooking }) => {
  return (
    <section className="relative w-full min-h-[70vh] flex items-center justify-center overflow-hidden bg-[#050505] py-24 border-t border-white/10">
      {/* High-Impact Realistic Cinematic Automotive Photo */}
      <img
        id="final-cta-image"
        src="https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=2200&q=90"
        alt="Automotive detailing precision finish"
        className="absolute inset-0 w-full h-full object-cover object-center scale-105 brightness-[0.45] contrast-[1.2]"
        referrerPolicy="no-referrer"
      />

      {/* Cinematic Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/50 to-[#050505]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/80 via-transparent to-[#050505]/80" />

      {/* Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#D4AF37] mb-4">
          EXCLUSIVE CARE
        </span>
        <h2
          id="final-cta-headline"
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white tracking-tighter font-heading uppercase leading-[0.95] mb-6"
        >
          YOUR CAR.<br />
          <span className="text-[#D4AF37]">
            OUR OBSESSION.
          </span>
        </h2>

        <p
          id="final-cta-subtext"
          className="text-base sm:text-lg text-white/70 max-w-md mx-auto mb-10 font-light tracking-wide"
        >
          Professional detailing in Brampton, Ontario.
        </p>

        <button
          id="final-cta-book-btn"
          onClick={onOpenBooking}
          className="px-10 py-5 rounded-sm text-[12px] font-bold uppercase tracking-widest text-black bg-[#D4AF37] hover:bg-white active:scale-[0.98] transition-all shadow-2xl flex items-center space-x-3 cursor-pointer"
        >
          <span>BOOK YOUR DETAIL</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};

