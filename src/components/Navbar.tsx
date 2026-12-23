import React, { useState, useEffect } from 'react';
import { Phone, Menu, X, Calendar, Crown, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/venueData';
import { NAV_PAGES, PageId } from '../navigation';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId, scrollTargetId?: string) => void;
  onOpenBookingModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate, onOpenBookingModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    page: PageId,
    scrollTargetId?: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(page, scrollTargetId);
  };

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-[#0B1B14] text-[#E5C368] py-2 px-4 text-xs font-medium border-b border-[#C5A059]/20 hidden sm:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
              {BUSINESS_INFO.address}
            </span>
            <span className="text-[#C5A059]/40">|</span>
            <span>Hours: Mon - Sun: 11 AM – 10 PM</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
              <span className="font-semibold">{BUSINESS_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <header
        className={`sticky top-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#07130E]/80 backdrop-blur-xl backdrop-saturate-150 shadow-[0_12px_40px_rgba(0,0,0,0.5)] py-2.5 border-b border-[#C5A059]/45'
            : 'bg-[#0F251C]/90 backdrop-blur-sm py-4 border-b border-[#C5A059]/20'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#/"
            onClick={(e) => handleNavClick(e, 'home')}
            className="flex items-center gap-3 group focus:outline-none shrink-0"
          >
            <div className="logo-gold-enter w-10 h-10 rounded-full bg-gradient-to-tr from-[#C5A059] to-[#DFBA61] flex items-center justify-center shadow-lg shadow-[#C5A059]/20 group-hover:scale-105 transition-transform">
              <Crown className="w-5 h-5 text-[#0B1B14]" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif-luxury text-xl sm:text-2xl font-bold tracking-wider text-white group-hover:text-[#E5C368] transition-colors whitespace-nowrap">
                LIBERTY GRAND
              </span>
              <span className="text-[10px] tracking-[0.25em] text-[#C5A059] font-medium uppercase -mt-1">
                Marquee Faisalabad
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-6">
            {NAV_PAGES.map((page) => {
              const isActive = currentPage === page.id;
              return (
                <a
                  key={page.id}
                  href={page.hash}
                  onClick={(e) => handleNavClick(e, page.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`text-sm font-medium whitespace-nowrap transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-[#C5A059] after:transition-all after:duration-300 ${
                    isActive
                      ? 'text-[#E5C368] after:w-full'
                      : 'text-slate-200 hover:text-[#E5C368] after:w-0 hover:after:w-full'
                  }`}
                >
                  {page.label}
                </a>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="hidden xl:flex items-center gap-2 px-3.5 py-2 rounded-full border border-[#C5A059]/40 text-[#E5C368] text-xs font-semibold hover:bg-[#C5A059]/10 transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{BUSINESS_INFO.phone}</span>
            </a>
            <a
              href="#/contact"
              onClick={(e) => {
                handleNavClick(e, 'contact', 'booking-form');
                if (onOpenBookingModal) onOpenBookingModal();
              }}
              className="px-5 py-2.5 rounded-full bg-gold-gradient text-[#0B1B14] font-semibold text-xs tracking-wider uppercase shadow-lg shadow-[#C5A059]/20 hover:brightness-110 active:scale-95 transition-all flex items-center gap-2 whitespace-nowrap"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Now</span>
            </a>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="p-2 rounded-full bg-[#C5A059]/20 text-[#E5C368] hover:bg-[#C5A059]/30 transition-colors"
              aria-label="Call Liberty Grand Marquee"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-200 hover:text-[#E5C368] hover:bg-white/5 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden bg-slate-950/80 backdrop-blur-md flex flex-col pt-20 px-6 pb-8 animate-fadeIn">
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-[#C5A059]/20">
            <div className="flex items-center gap-2">
              <Crown className="w-5 h-5 text-[#C5A059]" />
              <span className="font-serif-luxury text-lg text-white font-bold">LIBERTY GRAND</span>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-slate-400 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex flex-col gap-3 overflow-y-auto">
            {NAV_PAGES.map((page) => {
              const isActive = currentPage === page.id;
              return (
                <a
                  key={page.id}
                  href={page.hash}
                  onClick={(e) => handleNavClick(e, page.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`text-lg font-medium py-2.5 px-3 rounded-xl border-b border-white/5 flex items-center justify-between transition-colors ${
                    isActive
                      ? 'text-[#E5C368] bg-[#C5A059]/10 border border-[#C5A059]/30'
                      : 'text-slate-200 hover:text-[#E5C368]'
                  }`}
                >
                  <span>{page.label}</span>
                  <span className="text-xs text-[#C5A059]">→</span>
                </a>
              );
            })}
          </nav>

          <div className="mt-auto pt-6 flex flex-col gap-3 border-t border-[#C5A059]/20">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="w-full py-3 rounded-xl bg-white/10 text-white font-semibold text-center flex items-center justify-center gap-2 border border-white/10"
            >
              <Phone className="w-4 h-4 text-[#C5A059]" />
              <span>Call: {BUSINESS_INFO.phone}</span>
            </a>
            <a
              href="#/contact"
              onClick={(e) => handleNavClick(e, 'contact', 'booking-form')}
              className="w-full py-3 rounded-xl bg-gold-gradient text-[#0B1B14] font-bold text-center uppercase tracking-wider text-sm shadow-lg shadow-[#C5A059]/30"
            >
              Book Your Event
            </a>
          </div>
        </div>
      )}
    </>
  );
};
