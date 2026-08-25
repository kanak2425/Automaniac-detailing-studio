import React from 'react';

export const PhotoBreak: React.FC = () => {
  return (
    <section className="relative w-full h-[60vh] sm:h-[70vh] max-h-[700px] overflow-hidden flex items-center justify-center bg-[#050505] border-t border-b border-white/10">
      {/* High-res cinematic luxury automotive photo */}
      <img
        id="photo-break-image"
        src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2200&q=90"
        alt="Porsche sports car detailed finish under studio lights"
        className="absolute inset-0 w-full h-full object-cover object-center scale-105 brightness-[0.55] contrast-[1.15] transition-transform duration-700"
        referrerPolicy="no-referrer"
      />

      {/* Cinematic Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]" />
      <div className="absolute inset-0 bg-black/40" />

      {/* Overlay Typography */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <span className="inline-block text-[11px] font-bold uppercase tracking-[0.3em] text-[#D4AF37] mb-4">
          AUTOMANIAC PRECISION
        </span>
        <h2
          id="photo-break-text"
          className="text-3xl sm:text-5xl md:text-7xl font-bold text-white tracking-tighter font-heading uppercase max-w-4xl mx-auto leading-[0.95]"
        >
          THE DIFFERENCE IS IN THE DETAILS.
        </h2>
      </div>
    </section>
  );
};

