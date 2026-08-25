import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/detailingData';

interface NavbarProps {
  onOpenBooking: (serviceId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'SERVICES', href: '#services' },
    { name: 'WORK', href: '#gallery' },
    { name: 'ABOUT', href: '#about' },
    { name: 'REVIEWS', href: '#reviews' },
    { name: 'CONTACT', href: '#contact' },
  ];

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#050505]/95 backdrop-blur-md border-b border-white/10 py-3.5 shadow-2xl'
          : 'bg-transparent py-6 sm:py-7'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between">
        {/* Brand Logo - Minimal Top Left */}
        <a
          id="nav-brand-logo"
          href="#home"
          className="flex items-center space-x-2.5 group focus:outline-none"
        >
          <span className="text-lg sm:text-xl font-bold tracking-[0.25em] leading-none uppercase text-white group-hover:text-[#D4AF37] transition-colors font-heading">
            AUTOMANIAC
          </span>
        </a>

        {/* Desktop Minimal Navigation - Top Right */}
        <div className="hidden lg:flex items-center space-x-9">
          <nav id="desktop-nav-links" className="flex items-center space-x-8 text-[11px] uppercase tracking-[0.22em] font-medium text-white/70">
            {navLinks.map((link) => (
              <a
                key={link.name}
                id={`nav-link-${link.name.toLowerCase()}`}
                href={link.href}
                className="hover:text-white transition-colors py-1 relative group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#D4AF37] transition-all duration-200 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <a
              id="nav-phone-link"
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="text-[11px] font-semibold tracking-wider text-white/60 hover:text-[#D4AF37] transition-colors flex items-center space-x-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{BUSINESS_INFO.phone}</span>
            </a>

            {/* Small Outlined BOOK NOW Button */}
            <button
              id="nav-cta-book-btn"
              onClick={() => onOpenBooking()}
              className="px-5 py-2 rounded-sm border border-white/30 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-black text-white text-[11px] font-bold uppercase tracking-[0.2em] transition-all cursor-pointer backdrop-blur-sm"
            >
              BOOK NOW
            </button>
          </div>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center space-x-3 lg:hidden">
          <button
            id="mobile-cta-quick-btn"
            onClick={() => onOpenBooking()}
            className="px-3.5 py-1.5 rounded-sm border border-white/30 text-white text-[10px] font-bold uppercase tracking-widest"
          >
            BOOK
          </button>
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded text-white/80 hover:text-white hover:bg-white/10 focus:outline-none border border-white/10"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-[#0A0A0A] border-b border-white/10 px-6 pt-4 pb-6 space-y-4 animate-in fade-in slide-in-from-top-4 duration-200"
        >
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                id={`mobile-link-${link.name.toLowerCase()}`}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs uppercase tracking-[0.2em] font-medium text-white/80 hover:text-[#D4AF37] py-2 border-b border-white/5"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-2 flex flex-col space-y-3">
            <a
              id="mobile-phone-link"
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="flex items-center justify-center space-x-2 text-xs uppercase tracking-wider font-semibold text-white py-3 rounded-sm border border-white/10 bg-[#050505]"
            >
              <Phone className="w-4 h-4 text-[#D4AF37]" />
              <span>{BUSINESS_INFO.phone}</span>
            </a>

            <button
              id="mobile-drawer-book-btn"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full text-center text-xs font-bold uppercase tracking-widest text-black bg-[#D4AF37] hover:bg-white py-3 rounded-sm transition-colors cursor-pointer"
            >
              BOOK NOW
            </button>
          </div>
        </div>
      )}
    </header>
  );
};


