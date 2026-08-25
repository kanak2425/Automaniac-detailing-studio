import React, { useState, useRef, useCallback } from 'react';
import { ChevronsLeftRight } from 'lucide-react';
import { BEFORE_AFTER_DATA } from '../data/detailingData';

export const BeforeAfterSection: React.FC = () => {
  const [activeItemIndex, setActiveItemIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0 - 100)
  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);

  const currentItem = BEFORE_AFTER_DATA[activeItemIndex];

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 2) percentage = 2;
    if (percentage > 98) percentage = 98;
    setSliderPosition(percentage);
  }, []);

  const handleMouseDown = () => {
    isDraggingRef.current = true;
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  return (
    <section id="before-after" className="py-24 sm:py-32 bg-[#050505] relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center space-x-2 text-[#D4AF37] text-[11px] font-bold tracking-[0.25em] uppercase mb-3">
            <span>TRANSFORMATION</span>
          </div>
          <h2
            id="before-after-heading"
            className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tighter font-heading uppercase"
          >
            SEE THE DIFFERENCE
          </h2>
          <p className="text-base sm:text-lg text-white/60 leading-relaxed mt-3 font-light">
            Slide horizontally to inspect the profound contrast between neglected surfaces and our signature studio finish.
          </p>

          {/* Scenario Switcher Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {BEFORE_AFTER_DATA.map((item, idx) => (
              <button
                key={item.id}
                id={`ba-tab-${idx}`}
                onClick={() => {
                  setActiveItemIndex(idx);
                  setSliderPosition(50);
                }}
                className={`px-5 py-2.5 rounded-none sm:rounded-sm text-[11px] font-bold uppercase tracking-widest transition-all cursor-pointer ${
                  activeItemIndex === idx
                    ? 'bg-white text-black shadow-md'
                    : 'bg-[#0A0A0A] text-white/60 hover:text-white border border-white/10 hover:border-white/20'
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Comparison Slider Container */}
        <div className="max-w-5xl mx-auto">
          <div
            ref={containerRef}
            id="before-after-slider-container"
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            className="relative h-[380px] sm:h-[500px] md:h-[580px] w-full rounded-sm overflow-hidden select-none cursor-ew-resize border border-white/10 shadow-2xl bg-black"
          >
            {/* AFTER Image (Full background) */}
            <img
              src={currentItem.afterImage}
              alt={`${currentItem.title} After Finish`}
              className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none brightness-95"
              referrerPolicy="no-referrer"
            />

            {/* BEFORE Image (Clipped overlay) */}
            <div
              className="absolute inset-0 overflow-hidden pointer-events-none"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src={currentItem.beforeImage}
                alt={`${currentItem.title} Before Detail`}
                className="absolute inset-0 w-full h-full object-cover object-center max-w-none brightness-90"
                style={{
                  width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%',
                  height: '100%'
                }}
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Split Divider Line */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-[#D4AF37] pointer-events-none z-20 shadow-[0_0_12px_rgba(212,175,55,0.7)]"
              style={{ left: `${sliderPosition}%` }}
            >
              {/* Drag Handle Button */}
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#D4AF37] text-black flex items-center justify-center shadow-2xl border-2 border-black/80">
                <ChevronsLeftRight className="w-5 h-5 stroke-[2.5]" />
              </div>
            </div>

            {/* Static Badges */}
            <div className="absolute top-4 left-4 z-20">
              <span className="px-3 py-1.5 rounded-none bg-black/80 backdrop-blur-md text-[10px] font-bold uppercase tracking-widest text-white/90 border border-white/10 shadow">
                BEFORE • {currentItem.beforeLabel}
              </span>
            </div>

            <div className="absolute top-4 right-4 z-20">
              <span className="px-3 py-1.5 rounded-none bg-[#D4AF37] text-black text-[10px] font-bold uppercase tracking-widest shadow">
                AFTER • {currentItem.afterLabel}
              </span>
            </div>

            {/* Bottom Subtle Drag Hint */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
              <span className="px-4 py-1 rounded bg-black/75 backdrop-blur-md text-[10px] uppercase tracking-widest font-medium text-white/70 border border-white/10">
                Drag slider to compare
              </span>
            </div>
          </div>

          {/* Details below slider */}
          <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-sm bg-[#0A0A0A] border border-white/10">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#D4AF37]">
                {currentItem.serviceType}
              </span>
              <p className="text-sm text-white/70 mt-1 font-light">
                {currentItem.description}
              </p>
            </div>
            <div className="shrink-0 text-[11px] uppercase tracking-wider text-white/50">
              Vehicle: <span className="text-white font-medium">{currentItem.vehicle}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

