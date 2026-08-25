import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GalleryItem } from '../types';

interface LightboxModalProps {
  item: GalleryItem | null;
  items: GalleryItem[];
  onClose: () => void;
  onSelect: (item: GalleryItem) => void;
  onOpenBooking: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  item,
  items,
  onClose,
  onSelect,
  onOpenBooking,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!item) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') navigateNext();
      if (e.key === 'ArrowLeft') navigatePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, items]);

  if (!item) return null;

  const currentIndex = items.findIndex((i) => i.id === item.id);

  const navigateNext = () => {
    if (currentIndex < items.length - 1) {
      onSelect(items[currentIndex + 1]);
    } else {
      onSelect(items[0]);
    }
  };

  const navigatePrev = () => {
    if (currentIndex > 0) {
      onSelect(items[currentIndex - 1]);
    } else {
      onSelect(items[items.length - 1]);
    }
  };

  return (
    <div
      id="gallery-lightbox-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 sm:p-6 md:p-10 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative max-w-5xl w-full bg-[#0A0A0A] border border-white/10 rounded-sm overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#050505]">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#D4AF37]">
              {item.category.replace('-', ' ')}
            </span>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading uppercase tracking-tight">
              {item.vehicle}
            </h3>
          </div>
          <button
            id="lightbox-close-btn"
            onClick={onClose}
            className="p-2 rounded-sm text-white/50 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close Lightbox"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Media Frame */}
        <div className="relative flex-1 bg-black flex items-center justify-center overflow-hidden min-h-[300px] max-h-[60vh]">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-contain max-h-[58vh]"
            referrerPolicy="no-referrer"
          />

          {/* Navigation Arrows */}
          <button
            id="lightbox-prev-btn"
            onClick={navigatePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-sm bg-black/80 hover:bg-white/20 text-white border border-white/10 backdrop-blur-md transition-all cursor-pointer"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            id="lightbox-next-btn"
            onClick={navigateNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-sm bg-black/80 hover:bg-white/20 text-white border border-white/10 backdrop-blur-md transition-all cursor-pointer"
            aria-label="Next image"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Footer Details */}
        <div className="p-6 bg-[#050505] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="max-w-2xl">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-1 font-heading">
              {item.title}
            </h4>
            <p className="text-xs sm:text-sm text-white/60 leading-relaxed font-light">
              {item.caption}
            </p>
          </div>

          <button
            id="lightbox-book-btn"
            onClick={() => {
              onClose();
              onOpenBooking();
            }}
            className="shrink-0 px-6 py-3.5 rounded-sm text-[11px] font-bold uppercase tracking-widest text-black bg-[#D4AF37] hover:bg-white transition-colors cursor-pointer"
          >
            BOOK SIMILAR DETAIL
          </button>
        </div>
      </div>
    </div>
  );
};

