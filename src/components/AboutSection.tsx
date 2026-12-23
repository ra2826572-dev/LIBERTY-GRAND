import React from 'react';
import { CheckCircle2, Crown, Sparkles, Building2 } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, IMAGES, BUSINESS_INFO } from '../data/venueData';
import { PageId } from '../navigation';

interface AboutSectionProps {
  onNavigate?: (page: PageId, scrollTargetId?: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onNavigate }) => {
  return (
    <section id="about" className="py-20 lg:py-28 bg-[#FAF9F6] text-slate-900 relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual Showcase */}
          <div data-anim="left" className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src={IMAGES.interior}
                alt="Liberty Grand Marquee Interior Hall Setup"
                className="w-full h-[450px] sm:h-[520px] object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              
              {/* Bottom Caption on Image */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl glass-panel-dark text-white border border-[#C5A059]/30">
                <div className="flex items-center gap-2 text-[#E5C368] font-semibold text-xs uppercase tracking-wider mb-1">
                  <Crown className="w-4 h-4" />
                  <span>Grand Hall Interior</span>
                </div>
                <p className="text-sm font-light text-slate-200">
                  Crystal chandeliers, luxury carpet, and bespoke floral table arrangements tailored for royalty.
                </p>
              </div>
            </div>

            {/* Floating Decorative Card */}
            <div className="absolute -bottom-6 -right-2 sm:-right-6 bg-[#0F251C] text-white p-5 rounded-2xl border-2 border-[#C5A059] shadow-2xl hidden sm:block max-w-xs">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-gold-gradient flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5 text-[#0B1B14]" />
                </div>
                <div>
                  <div className="font-serif-luxury text-lg font-bold text-[#E5C368]">10/10 Ambiance</div>
                  <div className="text-xs text-slate-300">Clean & Luxury Environment</div>
                </div>
              </div>
              <p className="text-xs text-slate-300 italic">
                "Everything is perfect, staff, khana, clean environment and ambiance."
              </p>
            </div>
          </div>

          {/* Right Column: Narrative & Highlights */}
          <div data-anim="right" className="lg:col-span-6 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#9B7931] text-xs font-semibold uppercase tracking-widest mb-4 w-fit">
              <Building2 className="w-3.5 h-3.5" />
              <span>About Liberty Grand Marquee</span>
            </div>

            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-slate-900 leading-tight mb-6">
              Where Elegance Meets <span className="text-gold-gradient italic">Celebration</span>
            </h2>

            <p className="text-slate-700 text-base sm:text-lg leading-relaxed mb-6 font-normal">
              Liberty Grand Marquee is a premier event and wedding venue in Faisalabad, designed for grand weddings, walimas, receptions, family celebrations, and memorable events.
            </p>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-8">
              Located conveniently at 196 Ghona Road in Millat Town, our venue combines sophisticated architectural design with world-class hospitality. From breathtaking stage arrangements to meticulously served royal cuisine, we transform your special day into an unforgettable masterpiece.
            </p>

            {/* 9 Specified Highlights Grid */}
            <div className="card-lift bg-white rounded-2xl p-6 shadow-xl border border-[#E5DBCB] mb-8">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#9B7931] mb-4 flex items-center gap-2">
                <Crown className="w-4 h-4 text-[#C5A059]" />
                <span>Our Signature Venue Highlights</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {ABOUT_HIGHLIGHTS.map((highlight, index) => (
                  <div key={index} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0" />
                    <span className="text-sm font-semibold text-slate-800">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Contact CTA */}
            <div className="flex items-center gap-4">
              <a
                href="#/contact"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate('contact', 'booking-form');
                  }
                }}
                className="px-6 py-3 rounded-full bg-[#0F251C] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#1A3A2D] transition-colors shadow-md"
              >
                Plan Your Event
              </a>
              <span className="text-xs text-slate-500">
                Call Management: <strong className="text-slate-900">{BUSINESS_INFO.phone}</strong>
              </span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
