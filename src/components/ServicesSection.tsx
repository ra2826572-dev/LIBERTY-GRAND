import React, { useState } from 'react';
import { Calendar, Users, Sparkles, ArrowUpRight } from 'lucide-react';
import { SERVICES_LIST } from '../data/venueData';
import { EventService } from '../types';

interface ServicesSectionProps {
  onSelectService?: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [selectedService, setSelectedService] = useState<EventService | null>(null);

  const handleInquire = (title: string) => {
    if (onSelectService) {
      onSelectService(title);
    }
    const contactElement = document.querySelector('#contact');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-20 lg:py-28 bg-[#FAF9F6] text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#9B7931] text-xs font-semibold uppercase tracking-widest mb-3">
            <Calendar className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Event Hosting Capabilities</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-slate-900 mb-4">
            Services & <span className="text-gold-gradient italic">Event Hosting</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg font-normal">
            Whether hosting a regal Barat, a serene Walima, or a high-profile corporate gala, Liberty Grand Marquee tailors every detail to perfection.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES_LIST.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg border border-[#E5DBCB] hover:border-[#C5A059] transition-all duration-300 hover:-translate-y-1.5 flex flex-col group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute top-3 right-3 bg-[#0F251C]/90 text-[#E5C368] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-[#C5A059]/40">
                  {service.recommendedGuests}
                </span>
                <div className="absolute bottom-3 left-3 text-white">
                  <h3 className="font-serif-luxury text-xl font-bold leading-tight">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-300 font-light">{service.subtitle}</p>
                </div>
              </div>

              <div className="p-5 flex flex-col flex-1">
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6 font-normal">
                  {service.description}
                </p>

                <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => handleInquire(service.title)}
                    className="text-xs font-bold uppercase text-[#9B7931] hover:text-[#0F251C] flex items-center gap-1 group-hover:underline"
                  >
                    <span>Inquire for {service.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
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
