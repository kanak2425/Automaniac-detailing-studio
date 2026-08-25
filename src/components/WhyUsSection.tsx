import React from 'react';
import { Eye, Award, Sparkles, HeartHandshake } from 'lucide-react';
import { WHY_US_POINTS } from '../data/detailingData';

export const WhyUsSection: React.FC = () => {
  const icons = [
    <Eye className="w-5 h-5 text-[#D4AF37]" />,
    <Award className="w-5 h-5 text-[#D4AF37]" />,
    <Sparkles className="w-5 h-5 text-[#D4AF37]" />,
    <HeartHandshake className="w-5 h-5 text-[#D4AF37]" />
  ];

  return (
    <section className="py-24 sm:py-28 bg-[#050505] relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-[#D4AF37] text-[11px] font-bold tracking-[0.25em] uppercase mb-3">
            <span>THE AUTOMANIAC STANDARD</span>
          </div>
          <h2
            id="why-us-heading"
            className="text-3xl sm:text-5xl font-bold text-white tracking-tighter font-heading uppercase"
          >
            WHY AUTOMANIAC
          </h2>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_US_POINTS.map((point, index) => (
            <div
              key={point.title}
              id={`why-us-card-${index}`}
              className="p-8 bg-[#0A0A0A] border border-white/10 hover:border-[#D4AF37]/40 transition-colors flex flex-col justify-start rounded-sm"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="p-3 bg-[#111111] border border-white/10 rounded">
                  {icons[index]}
                </div>
                <span className="text-xs font-mono text-white/30 font-semibold">
                  0{index + 1}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white font-heading uppercase tracking-tight mb-3">
                {point.title}
              </h3>
              <p className="text-sm text-white/60 leading-relaxed font-light">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

