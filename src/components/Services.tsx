import React from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SERVICES_DATA } from '../data/detailingData';

interface ServicesProps {
  onOpenBooking: (serviceId?: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onOpenBooking }) => {
  return (
    <section id="services" className="py-24 sm:py-32 bg-[#050505] relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="inline-flex items-center space-x-2 text-[#D4AF37] text-[11px] font-bold tracking-[0.25em] uppercase mb-3">
            <span>OUR SPECIALTIES</span>
          </div>
          <h2
            id="services-heading"
            className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tighter font-heading mb-4 uppercase"
          >
            DETAILING, DONE RIGHT.
          </h2>
          <p
            id="services-supporting-text"
            className="text-base sm:text-lg text-white/60 leading-relaxed max-w-2xl font-light"
          >
            Professional detailing focused on restoring your vehicle's appearance, protecting its finish and delivering results you can see.
          </p>
        </div>

        {/* Services Grid (2x2 Balanced Luxury Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              className="group relative rounded-sm bg-[#0A0A0A] border border-white/10 overflow-hidden hover:border-[#D4AF37]/50 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Image Preview */}
              <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-black">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 brightness-[0.75] group-hover:brightness-90"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent" />
                
                {/* Service Tag */}
                <div className="absolute top-4 left-4">
                  <span className="inline-block px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white bg-black/80 backdrop-blur-md rounded-none border border-white/10">
                    {service.tag}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between -mt-6 relative z-10">
                <div>
                  <h3 className="text-2xl font-bold text-white font-heading uppercase tracking-tight group-hover:text-[#D4AF37] transition-colors mb-2">
                    {service.title}
                  </h3>
                  <p className="text-white/70 text-sm leading-relaxed mb-6 font-light">
                    {service.description}
                  </p>

                  {/* Feature Checklist */}
                  <ul className="space-y-2.5 mb-8">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-xs sm:text-sm text-white/60">
                        <CheckCircle2 className="w-4 h-4 text-[#D4AF37] mr-2.5 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Action */}
                <div className="pt-5 border-t border-white/10 flex items-center justify-between">
                  <button
                    id={`btn-book-${service.id}`}
                    onClick={() => onOpenBooking(service.id)}
                    className="inline-flex items-center text-[11px] font-bold uppercase tracking-widest text-white hover:text-[#D4AF37] group/btn transition-colors cursor-pointer"
                  >
                    <span>Request Detail for this Service</span>
                    <ArrowUpRight className="w-4 h-4 ml-1.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 text-[#D4AF37]" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

