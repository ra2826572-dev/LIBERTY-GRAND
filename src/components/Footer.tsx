import React from 'react';
import { MapPin, Phone, Clock, Facebook, Instagram, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/venueData';
import { NAV_PAGES, PageId } from '../navigation';

interface FooterProps {
  currentPage: PageId;
  onNavigate: (page: PageId, scrollTargetId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ currentPage, onNavigate }) => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, page: PageId) => {
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <footer className="bg-[#0B1B14] text-white pt-16 pb-8 border-t border-[#C5A059]/30 relative overflow-hidden">
      {/* Glow Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-[#C5A059]/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div data-anim className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Col */}
          <div className="lg:col-span-5 space-y-4">
            <a
              href="#/"
              onClick={(e) => handleNavClick(e, 'home')}
              className="inline-block focus:outline-none group"
              aria-label="Liberty Grand Marquee Home"
            >
              <img
                src="/assets/liberty-logo-transparent.png"
                alt="Liberty Grand Marquee"
                className="h-16 sm:h-20 w-auto object-contain drop-shadow-[0_2px_10px_rgba(197,160,89,0.25)] group-hover:scale-105 transition-transform duration-300"
              />
            </a>

            <p className="font-serif-luxury text-lg text-[#E5C368] italic">
              "Where Moments Turn Legendary"
            </p>

            <p className="text-slate-300 text-xs sm:text-sm font-light leading-relaxed max-w-sm">
              Faisalabad's premier luxury wedding venue and marquee hall, crafting memorable Barat, Walima, and corporate events with unmatched elegance.
            </p>

            {/* Social Links */}
            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Liberty Grand Marquee Facebook"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-[#E5C368] hover:border-[#C5A059] hover:bg-white/10 transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Liberty Grand Marquee Instagram"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-[#E5C368] hover:border-[#C5A059] hover:bg-white/10 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${BUSINESS_INFO.phoneRaw.replace(/^0/, '92')}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Liberty Grand Marquee WhatsApp"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-[#E5C368] hover:border-[#C5A059] hover:bg-white/10 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links Col */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif-luxury text-lg font-bold text-[#E5C368] uppercase tracking-wider">
              Quick Navigation
            </h4>
            <ul className="grid grid-cols-2 gap-2 text-xs">
              {NAV_PAGES.map((page) => {
                const isActive = currentPage === page.id;
                return (
                  <li key={page.id}>
                    <a
                      href={page.hash}
                      onClick={(e) => handleNavClick(e, page.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`transition-colors py-1 inline-block ${
                        isActive
                          ? 'text-[#E5C368] font-semibold'
                          : 'text-slate-300 hover:text-[#E5C368]'
                      }`}
                    >
                      {page.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact Details Col */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-serif-luxury text-lg font-bold text-[#E5C368] uppercase tracking-wider">
              Contact Information
            </h4>

            <ul className="space-y-3 text-xs text-slate-300 font-light">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.address}</span>
              </li>

              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#C5A059] shrink-0" />
                <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="hover:text-white font-semibold">
                  {BUSINESS_INFO.phone}
                </a>
              </li>

              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-white">Business Hours</div>
                  <div>Monday – Sunday: 11:00 AM – 10:00 PM</div>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright Statement */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© 2026 Liberty Grand Marquee. All Rights Reserved.</p>
          <p className="text-[11px] text-slate-500 flex items-center gap-1">
            <span>Crafted with distinction for Faisalabad's finest events.</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
