import React from 'react';
import { Phone, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/detailingData';

export const Footer: React.FC = () => {
  const footerLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Our Work', href: '#gallery' },
    { name: 'Before & After', href: '#before-after' },
    { name: 'About', href: '#about' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer id="main-footer" className="bg-[#050505] border-t border-white/10 py-16 text-white/50 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <span className="text-xl font-bold tracking-widest text-white uppercase font-heading">
              {BUSINESS_INFO.fullLegalName}
            </span>
            <div className="flex items-center space-x-2 text-white/50 mt-2">
              <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Brampton, Ontario, Canada</span>
            </div>
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="flex items-center space-x-2 text-white/80 hover:text-[#D4AF37] mt-2 font-medium transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{BUSINESS_INFO.phone}</span>
            </a>
          </div>

          {/* Nav Links */}
          <nav className="flex flex-wrap justify-center gap-8">
            {footerLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[11px] font-bold uppercase tracking-widest text-white/60 hover:text-[#D4AF37] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-white/40 text-center sm:text-left gap-4">
          <p>© 2026 Automaniac Detailing Studio. All rights reserved.</p>
          <p className="text-[11px] text-white/40 tracking-wider">
            Precision, Protection & Obsession With Details • Brampton, ON
          </p>
        </div>
      </div>
    </footer>
  );
};

