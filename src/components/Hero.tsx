import React from 'react';
import { Sparkles, ArrowRight, Phone, Award, Users, MapPin, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO, IMAGES } from '../data/venueData';
import { PageId } from '../navigation';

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
    <section id="home" className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center overflow-hidden bg-[#0B1B14]">
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={IMAGES.exterior}
          alt="Liberty Grand Marquee Exterior Twilight View"
          className="w-full h-full object-cover object-center hero-cinematic-zoom"
          referrerPolicy="no-referrer"
        />
        {/* Multilayered Gradient Overlay for Text Clarity */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B14] via-[#0F251C]/75 to-[#0B1B14]/60" />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Decorative Golden Ambient Lighting Spheres */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#DFBA61]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center flex flex-col items-center justify-center">
        {/* Crown Badge */}
        <div
          style={{ animationDelay: '0.1s' }}
          className="hero-appear-zoom inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel-dark border border-[#C5A059]/40 text-[#E5C368] text-xs font-semibold uppercase tracking-[0.25em] mb-6 shadow-xl"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
          <span>Faisalabad's Premier Wedding Venue</span>
        </div>

        {/* Hero Illuminated Facade Showcase */}
        <h1 className="sr-only">Liberty Grand Marquee</h1>
        <div
          style={{ animationDelay: '0.25s' }}
          className="hero-appear-zoom group w-full max-w-3xl mb-6 rounded-3xl overflow-hidden border-2 border-[#C5A059]/60 shadow-[0_24px_60px_rgba(0,0,0,0.65)] bg-[#0B1B14] relative"
        >
          <img
            src="/assets/aistudio/image_7ce17ba9.png"
            alt="Liberty Grand Marquee"
            className="img-hover-zoom w-full h-auto max-h-[380px] object-cover object-center block"
          />
          <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-[#E5C368]/30" />
        </div>

        {/* Tagline */}
        <p
          style={{ animationDelay: '0.42s' }}
          className="hero-appear font-serif-luxury text-2xl sm:text-3xl md:text-4xl text-[#E5C368] italic tracking-wide mb-6 drop-shadow-lg"
        >
          "Where Moments Turn Legendary"
        </p>

        {/* Supporting Text */}
        <p
          style={{ animationDelay: '0.56s' }}
          className="hero-appear max-w-2xl text-slate-200 text-base sm:text-lg md:text-xl font-light leading-relaxed mb-10 drop-shadow"
        >
          Celebrate your most precious moments in an elegant and unforgettable setting in the heart of Faisalabad.
        </p>

        {/* Action Buttons */}
        <div
          style={{ animationDelay: '0.7s' }}
          className="hero-appear flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-16"
        >
          <a
            href="#/contact"
            onClick={(e) => handleNavigate(e, 'contact', 'booking-form')}
            className="btn-pulse w-full sm:w-auto px-8 py-4 rounded-full bg-gold-gradient text-[#0B1B14] font-bold text-sm tracking-wider uppercase shadow-xl shadow-[#C5A059]/30 hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-3 group"
          >
            <span>Book Your Event</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href="#/venue"
            onClick={(e) => handleNavigate(e, 'venue')}
            className="w-full sm:w-auto px-8 py-4 rounded-full glass-panel-dark text-white font-semibold text-sm tracking-wider uppercase border border-[#C5A059]/50 hover:bg-[#C5A059]/20 hover:border-[#C5A059] active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <span>Explore Venue</span>
          </a>
        </div>

        {/* Bottom Feature Badges Bar */}
        <div
          style={{ animationDelay: '0.85s' }}
          className="hero-appear-zoom w-full max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 p-4 rounded-2xl glass-panel-dark border border-[#C5A059]/30 text-left"
        >
          <div className="flex items-center gap-3 p-2">
            <div className="w-9 h-9 rounded-full bg-[#C5A059]/20 flex items-center justify-center shrink-0">
              <Users className="w-4 h-4 text-[#E5C368]" />
            </div>
            <div>
              <div className="text-white font-bold text-sm sm:text-base">1,500+ Capacity</div>
              <div className="text-xs text-slate-300">Spacious Hall</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-2">
            <div className="w-9 h-9 rounded-full bg-[#C5A059]/20 flex items-center justify-center shrink-0">
              <Award className="w-4 h-4 text-[#E5C368]" />
            </div>
            <div>
              <div className="text-white font-bold text-sm sm:text-base">2,700+ Reviews</div>
              <div className="text-xs text-slate-300">Guest Trust</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-2">
            <div className="w-9 h-9 rounded-full bg-[#C5A059]/20 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-4 h-4 text-[#E5C368]" />
            </div>
            <div>
              <div className="text-white font-bold text-sm sm:text-base">10/10 Service</div>
              <div className="text-xs text-slate-300">Quality Food</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-2">
            <div className="w-9 h-9 rounded-full bg-[#C5A059]/20 flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4 text-[#E5C368]" />
            </div>
            <div>
              <div className="text-white font-bold text-sm sm:text-base">Millat Town</div>
              <div className="text-xs text-slate-300">196 Ghona Road</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
