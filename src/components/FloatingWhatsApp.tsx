import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/venueData';

export const FloatingWhatsApp: React.FC = () => {
  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.phoneRaw.replace(/^0/, '92')}?text=${encodeURIComponent('Hi Liberty Grand Marquee, I would like to inquire about booking an event.')}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-auto">
      {/* Phone Call Float Button */}
      <a
        href={`tel:${BUSINESS_INFO.phoneRaw}`}
        aria-label="Call Liberty Grand Marquee"
        className="w-12 h-12 rounded-full bg-[#0F251C] text-[#E5C368] border-2 border-[#C5A059] shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all group"
      >
        <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform" />
      </a>

      {/* WhatsApp Chat Float Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Liberty Grand Marquee"
        className="px-4 py-3 rounded-full bg-[#25D366] text-white shadow-2xl flex items-center gap-2.5 font-bold text-xs uppercase tracking-wider hover:scale-105 active:scale-95 transition-all border border-white/20 group"
      >
        <MessageCircle className="w-5 h-5 fill-current" />
        <span className="hidden sm:inline">WhatsApp Booking</span>
      </a>
    </div>
  );
};
