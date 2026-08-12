import React from 'react';
import { Crown, Sparkles, Flower2, UtensilsCrossed, Users, Maximize, Heart, PartyPopper } from 'lucide-react';
import { VENUE_FEATURES } from '../data/venueData';

export const VenueFeatures: React.FC = () => {
  const getFeatureIcon = (iconName: string) => {
    switch (iconName) {
      case 'Crown': return <Crown className="w-6 h-6 text-[#C5A059]" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-[#C5A059]" />;
      case 'Flower2': return <Flower2 className="w-6 h-6 text-[#C5A059]" />;
      case 'UtensilsCrossed': return <UtensilsCrossed className="w-6 h-6 text-[#C5A059]" />;
      case 'Users': return <Users className="w-6 h-6 text-[#C5A059]" />;
      case 'Maximize': return <Maximize className="w-6 h-6 text-[#C5A059]" />;
      case 'Heart': return <Heart className="w-6 h-6 text-[#C5A059]" />;
      case 'PartyPopper': return <PartyPopper className="w-6 h-6 text-[#C5A059]" />;
      default: return <Crown className="w-6 h-6 text-[#C5A059]" />;
    }
  };

  return (
    <section id="venue-features" className="py-20 bg-[#0F251C] text-white relative overflow-hidden">
      {/* Decorative Golden Line Top and Bottom */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gold-gradient" />
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gold-gradient" />

      {/* Glow Orbs */}
      <div className="absolute top-10 right-10 w-80 h-80 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#DFBA61]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A059]/20 border border-[#C5A059]/40 text-[#E5C368] text-xs font-semibold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Excellence & Sophistication</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-white mb-4">
            Venue <span className="text-gold-gradient italic">Features & Amenities</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg font-light">
            Every feature at Liberty Grand Marquee is meticulously crafted to ensure a seamless, luxurious, and memorable celebration for you and your guests.
          </p>
        </div>

        {/* 8 Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VENUE_FEATURES.map((feature, idx) => (
            <div
              key={feature.id}
              className="group relative bg-[#0B1B14] rounded-2xl p-7 border border-[#C5A059]/20 hover:border-[#C5A059]/80 transition-all duration-300 hover:-translate-y-1.5 shadow-xl hover:shadow-2xl hover:shadow-[#C5A059]/10 flex flex-col"
            >
              <div className="w-12 h-12 rounded-xl bg-[#0F251C] border border-[#C5A059]/30 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-[#C5A059]/20 transition-all duration-300">
                {getFeatureIcon(feature.iconName)}
              </div>

              <div className="text-[10px] font-bold text-[#C5A059] uppercase tracking-widest mb-1">
                0{idx + 1}
              </div>

              <h3 className="font-serif-luxury text-xl font-bold text-white mb-2 group-hover:text-[#E5C368] transition-colors">
                {feature.title}
              </h3>

              <p className="text-slate-300 text-sm leading-relaxed font-light">
                {feature.description}
              </p>

              <div className="mt-auto pt-4 border-t border-white/5 text-xs text-[#C5A059] font-medium opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                <span>Liberty Standard</span>
                <span>→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
