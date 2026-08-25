import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, Droplets, ShieldCheck, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/detailingData';

interface HeroProps {
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Trigger animations immediately upon mount
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative w-full h-screen min-h-[680px] flex items-center justify-center overflow-hidden bg-[#050505] select-none"
    >
      {/* 
        ========================================================================
        1. CINEMATIC AUTOMOTIVE PHOTOGRAPHY & CAMERA MOVEMENT
        Ultra-realistic professional photograph of freshly detailed luxury car 
        with deep gloss paint, realistic studio lighting reflections & beading.
        ========================================================================
      */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          className="relative w-full h-full"
          initial={{ scale: 1.0, filter: 'brightness(0.35) contrast(1.15)' }}
          animate={{
            scale: 1.05,
            filter: 'brightness(0.72) contrast(1.18)',
          }}
          transition={{
            duration: 8,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <img
            id="hero-background-image"
            src="https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=2600&q=95"
            alt="Freshly detailed luxury vehicle with mirror paint reflection and hydrophobic water beading"
            className="w-full h-full object-cover object-center scale-105"
            referrerPolicy="no-referrer"
          />

          {/* 
            Subtle studio light gleam moving across the paintwork 
            Mimics overhead precision studio lighting sweeping across the glossy clear coat
          */}
          <motion.div
            className="absolute inset-0 pointer-events-none opacity-40 mix-blend-overlay"
            initial={{ x: '-100%', opacity: 0 }}
            animate={{ x: '120%', opacity: [0, 0.5, 0.7, 0.4, 0] }}
            transition={{
              duration: 5.5,
              delay: 0.6,
              ease: [0.25, 1, 0.5, 1],
            }}
            style={{
              background:
                'linear-gradient(105deg, transparent 20%, rgba(255,255,255,0.03) 40%, rgba(255,255,255,0.22) 50%, rgba(212,175,55,0.18) 55%, transparent 70%)',
            }}
          />
        </motion.div>

        {/* 
          Sophisticated subtle optical dark gradients:
          Ensures typography readability while preserving full brilliance of the detailed vehicle
        */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-[#050505]/50 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/60 via-transparent to-[#050505]/60 pointer-events-none" />
        <div className="absolute inset-0 bg-black/20 pointer-events-none" />
      </div>

      {/* 
        ========================================================================
        2. ELEGANT SEQUENCED TEXT REVEAL
        Clean, minimal typography prioritizing the car photography
        ========================================================================
      */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-8 lg:px-12 text-center pt-24 sm:pt-28 pb-20 flex flex-col items-center">
        
        {/* Brand reveal */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mb-4 flex flex-col items-center"
        >
          <span className="text-sm sm:text-base font-bold tracking-[0.35em] text-white uppercase font-heading">
            AUTOMANIAC
          </span>
          <span className="text-[9px] sm:text-[10px] tracking-[0.4em] text-[#D4AF37] font-semibold uppercase mt-1">
            DETAILING STUDIO
          </span>
        </motion.div>

        {/* Primary Headline */}
        <motion.h1
          id="hero-main-headline"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tighter leading-[0.95] max-w-4xl font-heading uppercase mb-5"
        >
          YOUR CAR DESERVES <br className="hidden sm:inline" />
          <span className="text-white/95">
            MORE THAN CLEAN.
          </span>
        </motion.h1>

        {/* Small Supporting Text */}
        <motion.p
          id="hero-supporting-text"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.05, ease: [0.16, 1, 0.3, 1] }}
          className="text-sm sm:text-base md:text-lg text-white/70 max-w-lg mx-auto leading-relaxed font-light tracking-wide mb-8"
        >
          Premium automotive detailing in Brampton, Ontario.
        </motion.p>

        {/* Two Clean CTA Buttons */}
        <motion.div
          id="hero-cta-group"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <button
            id="hero-primary-book-btn"
            onClick={onOpenBooking}
            className="w-full sm:w-auto px-9 py-4 bg-[#D4AF37] text-black text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.2em] hover:bg-white active:scale-[0.98] transition-colors flex items-center justify-center space-x-2.5 rounded-sm cursor-pointer shadow-2xl shadow-black/80"
          >
            <span>BOOK YOUR DETAIL</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <a
            id="hero-secondary-work-btn"
            href="#gallery"
            className="w-full sm:w-auto px-9 py-4 border border-white/25 bg-black/40 backdrop-blur-sm text-white text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.2em] hover:bg-white/10 hover:border-white/50 transition-colors text-center rounded-sm"
          >
            VIEW OUR WORK
          </a>
        </motion.div>

        {/* Subtle Rating & Location Trust Anchor */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1.7 }}
          className="mt-10 flex items-center space-x-6 text-[10px] uppercase tracking-[0.25em] text-white/45 font-medium"
        >
          <div className="flex items-center space-x-2">
            <span className="text-[#D4AF37]">★★★★★</span>
            <span>4.9 GOOGLE (249+ REVIEWS)</span>
          </div>
          <span className="hidden sm:inline text-white/20">•</span>
          <div className="hidden sm:flex items-center space-x-1.5">
            <MapPin className="w-3 h-3 text-[#D4AF37]" />
            <span>BRAMPTON STUDIO</span>
          </div>
        </motion.div>
      </div>

      {/* 
        ========================================================================
        3. SCROLL INDICATOR
        "SCROLL TO EXPLORE" with a thin animated line
        ========================================================================
      */}
      <motion.a
        id="hero-scroll-indicator"
        href="#services"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.9 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center space-y-2 text-white/40 hover:text-white transition-colors group cursor-pointer"
        aria-label="Scroll to explore services"
      >
        <span className="text-[9px] uppercase tracking-[0.3em] font-semibold text-white/45 group-hover:text-white transition-colors">
          SCROLL TO EXPLORE
        </span>
        <div className="w-[1px] h-8 bg-white/15 relative overflow-hidden">
          <motion.div
            className="w-full h-3 bg-[#D4AF37]"
            animate={{
              y: [0, 24, 0],
              opacity: [0.2, 1, 0.2],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>
      </motion.a>
    </section>
  );
};


