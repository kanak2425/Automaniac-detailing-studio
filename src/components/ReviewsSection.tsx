import React from 'react';
import { Star, Quote } from 'lucide-react';
import { REVIEWS_DATA } from '../data/detailingData';

export const ReviewsSection: React.FC = () => {
  return (
    <section id="reviews" className="py-24 sm:py-32 bg-[#050505] relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header with Google Rating Badge */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <div className="inline-flex items-center space-x-2 text-[#D4AF37] text-[11px] font-bold tracking-[0.25em] uppercase mb-3">
              <span>CLIENT TESTIMONIALS</span>
            </div>
            <h2
              id="reviews-heading"
              className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tighter font-heading uppercase"
            >
              WHAT OUR CLIENTS SAY
            </h2>
          </div>

          {/* Rating Summary Card */}
          <div
            id="google-rating-summary-card"
            className="flex items-center space-x-4 p-5 rounded-sm bg-[#0A0A0A] border border-white/10 self-start md:self-auto shadow-xl"
          >
            <div className="text-3xl sm:text-4xl font-bold text-white font-heading tracking-tight">
              4.9 <span className="text-sm font-normal text-white/40">/ 5</span>
            </div>
            <div className="border-l border-white/10 pl-4 space-y-1">
              <div className="flex items-center space-x-1 text-[#D4AF37]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-white/80">
                249 GOOGLE REVIEWS
              </div>
            </div>
          </div>
        </div>

        {/* Real Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {REVIEWS_DATA.map((review) => (
            <div
              key={review.id}
              id={`review-card-${review.id}`}
              className="p-8 rounded-sm bg-[#0A0A0A] border border-white/10 hover:border-[#D4AF37]/40 transition-colors flex flex-col justify-between"
            >
              <div>
                {/* Quote Icon & Stars */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-1 text-[#D4AF37]">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-white/20 rotate-180" />
                </div>

                {/* Actual Review Quote */}
                <p className="text-base text-white/80 leading-relaxed italic font-light mb-8">
                  "{review.quote}"
                </p>
              </div>

              {/* Attribution */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                  <span className="text-xs uppercase tracking-wider font-semibold text-white/90">
                    {review.authorLabel}
                  </span>
                </div>
                <span className="text-[11px] text-white/40 font-mono">
                  {review.date}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

