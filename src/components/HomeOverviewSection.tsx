import React from 'react';
import {
  Building2,
  UtensilsCrossed,
  Sparkles,
  Calendar,
  Camera,
  Star,
  Phone,
  ArrowRight,
  Crown,
} from 'lucide-react';
import { NAV_PAGES, PageId } from '../navigation';

interface HomeOverviewSectionProps {
  onNavigate: (page: PageId, scrollTargetId?: string) => void;
}

const PAGE_ICONS: Record<Exclude<PageId, 'home'>, React.ReactNode> = {
  about: <Building2 className="w-6 h-6 text-[#C5A059]" />,
  menu: <UtensilsCrossed className="w-6 h-6 text-[#C5A059]" />,
  venue: <Sparkles className="w-6 h-6 text-[#C5A059]" />,
  services: <Calendar className="w-6 h-6 text-[#C5A059]" />,
  gallery: <Camera className="w-6 h-6 text-[#C5A059]" />,
  reviews: <Star className="w-6 h-6 text-[#C5A059]" />,
  contact: <Phone className="w-6 h-6 text-[#C5A059]" />,
};

export const HomeOverviewSection: React.FC<HomeOverviewSectionProps> = ({ onNavigate }) => {
  const explorePages = NAV_PAGES.filter(
    (page): page is typeof page & { id: Exclude<PageId, 'home'> } => page.id !== 'home'
  );

  return (
    <section className="py-20 bg-[#FAF9F6] text-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#9B7931] text-xs font-semibold uppercase tracking-widest mb-3">
            <Crown className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Explore Liberty Grand</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-slate-900 mb-3">
            Everything for Your <span className="text-gold-gradient italic">Grand Celebration</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Visit dedicated pages for our official menu card, venue planner, gallery, reviews, and booking form.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {explorePages.map((page) => (
            <a
              key={page.id}
              href={page.hash}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(page.id);
              }}
              className="group bg-white rounded-2xl p-6 shadow-md border border-[#E5DBCB] hover:border-[#C5A059] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#0F251C] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  {PAGE_ICONS[page.id]}
                </div>
                <h3 className="font-serif-luxury text-2xl font-bold text-slate-900 mb-1.5 group-hover:text-[#9B7931] transition-colors">
                  {page.label}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {page.shortDesc}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#E5DBCB]/70 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#9B7931] group-hover:text-[#0F251C] transition-colors">
                <span>Open Page</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </a>
          ))}

          {/* Quick Book CTA Card to balance the 8-card grid on xl */}
          <button
            type="button"
            onClick={() => onNavigate('contact', 'booking-form')}
            className="group bg-[#0F251C] rounded-2xl p-6 shadow-xl border-2 border-[#C5A059]/60 hover:border-[#E5C368] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between text-left cursor-pointer"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-gold-gradient flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <Crown className="w-6 h-6 text-[#0B1B14]" />
              </div>
              <h3 className="font-serif-luxury text-2xl font-bold text-white mb-1.5">
                Reserve Your Date
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Lock in your wedding, walima, or gala date with our management team.
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-[#C5A059]/30 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#E5C368]">
              <span>Book Now</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};
