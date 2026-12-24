import React from 'react';
import { Sparkles, ArrowRight, Award, Users, MapPin, CheckCircle2 } from 'lucide-react';
import { PageId } from '../navigation';
import heroFacadeImg from '../assets/images/liberty_grand_hero_1798101833263.jpg';

interface HeroProps {
  onNavigate?: (page: PageId, scrollTargetId?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const handleNavigate = (
    e: React.MouseEvent<HTMLAnchorElement>,
    page: PageId,
    scrollTargetId?: string
  ) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(page, scrollTargetId);
    }
  };

  return (
    <section id="home" className="relative bg-[#08150F] overflow-hidden">
      {/* Panoramic Hero Visual Stage */}
      <div className="relative w-full h-[270px] sm:h-[460px] lg:h-[580px] xl:h-[640px] overflow-hidden">
        <img
          src={heroFacadeImg}
          alt="Liberty Grand Marquee Exterior Twilight View"
          className="w-full h-full object-cover object-[center_28%] hero-cinematic-zoom"
        />

        {/* Whisper-light top scrim for smooth blend beneath navbar */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#08150F]/55 to-transparent" />

        {/* Subtle bottom vignette keeping the illuminated facade crisp and vivid */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#08150F] via-[#08150F]/50 to-transparent" />

        {/* Subtle side edge vignette for cinematic framing on ultra-wide monitors */}
        <div className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#08150F]/35 to-transparent" />
        <div className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#08150F]/35 to-transparent" />

        {/* Desktop & Tablet Content — anchored cleanly in lower courtyard band */}
        <div className="hidden sm:flex absolute inset-x-0 bottom-0 z-10 flex-col items-center text-center px-6 pb-9 lg:pb-12">
          <div
            style={{ animationDelay: '0.1s' }}
            className="hero-appear-zoom inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#08150F]/70 backdrop-blur-md border border-[#C5A059]/45 text-[#E5C368] text-[11px] font-semibold uppercase tracking-[0.26em] mb-3 shadow-lg"
          >
            <Sparkles className="w-3 h-3 text-[#C5A059]" />
            <span>Faisalabad's Premier Wedding Venue</span>
          </div>

          <h1
            style={{ animationDelay: '0.22s' }}
            className="hero-appear font-serif-luxury text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-wider leading-none mb-2.5 drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]"
          >
            LIBERTY GRAND{' '}
            <span className="text-gold-gradient italic font-normal">Marquee</span>
          </h1>

          <p
            style={{ animationDelay: '0.38s' }}
            className="hero-appear font-serif-luxury text-lg md:text-2xl text-[#E5C368] italic tracking-wide mb-5 drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]"
          >
            "Where Moments Turn Legendary"
          </p>

          <div
            style={{ animationDelay: '0.52s' }}
            className="hero-appear flex items-center justify-center gap-3.5"
          >
            <a
              href="#/contact"
              onClick={(e) => handleNavigate(e, 'contact', 'booking-form')}
              className="btn-pulse px-7 py-3 rounded-full bg-gold-gradient text-[#0B1B14] font-bold text-xs tracking-[0.16em] uppercase shadow-xl shadow-[#C5A059]/30 hover:brightness-110 active:scale-95 transition-all flex items-center gap-2.5 group"
            >
              <span>Book Your Event</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#/venue"
              onClick={(e) => handleNavigate(e, 'venue')}
              className="px-7 py-3 rounded-full bg-[#08150F]/65 backdrop-blur-md text-white font-semibold text-xs tracking-[0.16em] uppercase border border-[#C5A059]/60 hover:bg-[#C5A059]/20 hover:border-[#E5C368] active:scale-95 transition-all"
            >
              Explore Venue
            </a>
          </div>
        </div>
      </div>

      {/* Mobile Content Band — keeps the facade photo 100% unobstructed on phones */}
      <div className="sm:hidden px-5 pt-6 pb-8 text-center flex flex-col items-center bg-[#08150F]">
        <div
          style={{ animationDelay: '0.1s' }}
          className="hero-appear-zoom inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0F251C] border border-[#C5A059]/40 text-[#E5C368] text-[10px] font-semibold uppercase tracking-[0.22em] mb-3"
        >
          <Sparkles className="w-3 h-3 text-[#C5A059]" />
          <span>Faisalabad's Premier Venue</span>
        </div>

        <h1
          style={{ animationDelay: '0.22s' }}
          className="hero-appear font-serif-luxury text-4xl font-bold text-white tracking-wide leading-tight mb-2"
        >
          LIBERTY GRAND{' '}
          <span className="block text-gold-gradient italic font-normal">Marquee</span>
        </h1>

        <p
          style={{ animationDelay: '0.35s' }}
          className="hero-appear font-serif-luxury text-xl text-[#E5C368] italic mb-5"
        >
          "Where Moments Turn Legendary"
        </p>

        <div
          style={{ animationDelay: '0.48s' }}
          className="hero-appear flex flex-col gap-3 w-full max-w-xs"
        >
          <a
            href="#/contact"
            onClick={(e) => handleNavigate(e, 'contact', 'booking-form')}
            className="btn-pulse w-full px-6 py-3.5 rounded-full bg-gold-gradient text-[#0B1B14] font-bold text-xs tracking-wider uppercase shadow-lg shadow-[#C5A059]/25 flex items-center justify-center gap-2"
          >
            <span>Book Your Event</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#/venue"
            onClick={(e) => handleNavigate(e, 'venue')}
            className="w-full px-6 py-3 rounded-full bg-white/5 text-white font-semibold text-xs tracking-wider uppercase border border-[#C5A059]/50 flex items-center justify-center"
          >
            Explore Venue
          </a>
        </div>
      </div>

      {/* Dedicated Emerald & Gold Trust Strip */}
      <div className="bg-[#0B1B14] border-y border-[#C5A059]/30">
        <div
          style={{ animationDelay: '0.65s' }}
          className="hero-appear-zoom max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 md:divide-x md:divide-[#C5A059]/20"
        >
          <div className="flex items-center justify-center gap-3 md:px-4">
            <div className="w-10 h-10 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/30 flex items-center justify-center shrink-0">
              <Users className="w-4 h-4 text-[#E5C368]" />
            </div>
            <div>
              <div className="text-white font-bold text-sm sm:text-base leading-tight">1,500+ Capacity</div>
              <div className="text-xs text-slate-400">Spacious Hall</div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 md:px-4">
            <div className="w-10 h-10 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/30 flex items-center justify-center shrink-0">
              <Award className="w-4 h-4 text-[#E5C368]" />
            </div>
            <div>
              <div className="text-white font-bold text-sm sm:text-base leading-tight">2,700+ Reviews</div>
              <div className="text-xs text-slate-400">Guest Trust</div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 md:px-4">
            <div className="w-10 h-10 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/30 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-4 h-4 text-[#E5C368]" />
            </div>
            <div>
              <div className="text-white font-bold text-sm sm:text-base leading-tight">10/10 Service</div>
              <div className="text-xs text-slate-400">Quality Food</div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 md:px-4">
            <div className="w-10 h-10 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/30 flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4 text-[#E5C368]" />
            </div>
            <div>
              <div className="text-white font-bold text-sm sm:text-base leading-tight">Millat Town</div>
              <div className="text-xs text-slate-400">196 Ghona Road</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
