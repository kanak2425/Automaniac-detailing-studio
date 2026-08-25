import React, { useState } from 'react';
import { ZoomIn } from 'lucide-react';
import { GALLERY_DATA } from '../data/detailingData';
import { GalleryItem } from '../types';

interface WorkGalleryProps {
  onOpenLightbox: (item: GalleryItem) => void;
}

export const WorkGallery: React.FC<WorkGalleryProps> = ({ onOpenLightbox }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Work' },
    { id: 'paint-correction', label: 'Paint Correction' },
    { id: 'ceramic-coating', label: 'Ceramic Coating' },
    { id: 'interior', label: 'Interior Restoration' },
    { id: 'exterior', label: 'Exterior Details' },
    { id: 'wheels', label: 'Wheels & Calipers' }
  ];

  const filteredItems = activeCategory === 'all'
    ? GALLERY_DATA
    : GALLERY_DATA.filter((item) => item.category === activeCategory);

  return (
    <section id="gallery" className="py-24 sm:py-32 bg-[#050505] relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            <div className="inline-flex items-center space-x-2 text-[#D4AF37] text-[11px] font-bold tracking-[0.25em] uppercase mb-3">
              <span>PORTFOLIO</span>
            </div>
            <h2
              id="gallery-heading"
              className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tighter font-heading uppercase"
            >
              OUR WORK
            </h2>
            <p
              id="gallery-supporting-text"
              className="text-base sm:text-lg text-white/60 leading-relaxed max-w-xl mt-3 font-light"
            >
              A closer look at the finish, precision and attention to detail behind every vehicle.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                id={`filter-btn-${cat.id}`}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-sm text-[11px] font-bold uppercase tracking-widest transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-[#D4AF37] text-black shadow-md'
                    : 'bg-[#0A0A0A] text-white/60 hover:text-white border border-white/10 hover:border-white/20'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              id={`gallery-item-${item.id}`}
              onClick={() => onOpenLightbox(item)}
              className="group relative rounded-sm overflow-hidden bg-black border border-white/10 cursor-pointer hover:border-[#D4AF37]/50 transition-all duration-300 shadow-xl"
            >
              {/* Image with subtle zoom on hover */}
              <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-950">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 brightness-90 group-hover:brightness-100"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Overlay vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              {/* Top tag & zoom icon */}
              <div className="absolute top-3.5 right-3.5 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="p-2 rounded-full bg-black/70 backdrop-blur-md text-[#D4AF37] border border-white/20 inline-flex items-center justify-center">
                  <ZoomIn className="w-4 h-4" />
                </span>
              </div>

              {/* Card Footer info */}
              <div className="absolute bottom-0 left-0 right-0 p-5 transform translate-y-1 group-hover:translate-y-0 transition-transform">
                <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] mb-1">
                  {item.vehicle}
                </span>
                <h3 className="text-sm sm:text-base font-bold text-white leading-snug line-clamp-1 uppercase tracking-tight">
                  {item.title}
                </h3>
                <p className="text-xs text-white/60 mt-1 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-light">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

