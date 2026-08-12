import React, { useState } from 'react';
import { UtensilsCrossed, Sparkles, Check, Coffee, Cake, ShieldAlert, Search, Flame, ArrowRight, FileText, Maximize2, X, Download } from 'lucide-react';
import { MENU_PACKAGES, DESSERT_CHOICES, DRINKS_MENU, EXTRA_ADDONS, MENU_POLICIES, MENU_POSTER_IMAGE, MenuPackage } from '../data/menuData';

interface MenuSectionProps {
  onSelectPackage?: (packageTitle: string, price: number) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ onSelectPackage }) => {
  const [activeTab, setActiveTab] = useState<'poster' | 'packages' | 'desserts' | 'drinks' | 'extras' | 'terms'>('poster');
  const [selectedTier, setSelectedTier] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const tiers = ['All', 'Popular', 'Standard', 'Deluxe', 'Royal', 'VIP'];

  const filteredPackages = MENU_PACKAGES.filter((pkg) => {
    const matchesTier = selectedTier === 'All' || pkg.tier === selectedTier || (selectedTier === 'Popular' && pkg.popularTag);
    const matchesQuery = searchQuery === '' ||
      pkg.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pkg.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pkg.items.some(item => item.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesTier && matchesQuery;
  });

  const handlePackageClick = (pkg: MenuPackage) => {
    if (onSelectPackage) {
      onSelectPackage(`${pkg.code} - ${pkg.title}`, pkg.pricePerHead);
    }
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="menu" className="py-20 lg:py-28 bg-[#0B1B14] text-white relative overflow-hidden">
      {/* Decorative Golden Ambient Lighting */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-[#DFBA61]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel-dark border border-[#C5A059]/40 text-[#E5C368] text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            <UtensilsCrossed className="w-4 h-4 text-[#C5A059]" />
            <span>Royal Culinary Selection</span>
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            Liberty Grand <span className="text-gold-gradient italic">Official Menu</span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg font-light leading-relaxed">
            View the official menu card or explore individual packages A through I, live cooking counters, and desserts.
          </p>
        </div>

        {/* Category Tabs Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
          {[
            { id: 'poster', label: 'Original Menu Card', icon: FileText },
            { id: 'packages', label: 'Banquet Packages (A - I)', icon: UtensilsCrossed },
            { id: 'desserts', label: 'Dessert Selection', icon: Cake },
            { id: 'drinks', label: 'Beverages & Tea Bar', icon: Coffee },
            { id: 'extras', label: 'Live Stations & Extras', icon: Flame },
            { id: 'terms', label: 'Catering Terms & Rules', icon: ShieldAlert },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-5 py-3 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
                  isActive
                    ? 'bg-gold-gradient text-[#0B1B14] shadow-xl shadow-[#C5A059]/30 scale-105 font-bold'
                    : 'glass-panel-dark text-slate-300 hover:text-white border border-[#C5A059]/20 hover:border-[#C5A059]/60'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 0: ORIGINAL MENU POSTER IMAGE VIEW */}
        {activeTab === 'poster' && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-[#0F251C] rounded-3xl p-6 sm:p-8 border-2 border-[#C5A059]/50 shadow-2xl relative overflow-hidden flex flex-col items-center">
              
              {/* Badge & Action Header */}
              <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 pb-6 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold-gradient flex items-center justify-center text-[#0B1B14]">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif-luxury text-xl font-bold text-white">
                      Official Liberty Grand Menu Card
                    </h3>
                    <p className="text-xs text-slate-300">
                      As displayed at our marquee office at Bhaiwala Road, Millat Town, Faisalabad.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="px-5 py-2.5 rounded-full bg-gold-gradient text-[#0B1B14] font-bold text-xs uppercase tracking-wider flex items-center gap-2 hover:brightness-110 transition-all shadow-lg"
                  >
                    <Maximize2 className="w-4 h-4" />
                    <span>Zoom Fullscreen</span>
                  </button>
                </div>
              </div>

              {/* Menu Poster Card Display Container */}
              <div 
                onClick={() => setIsModalOpen(true)}
                className="relative group cursor-pointer rounded-2xl overflow-hidden border-2 border-[#C5A059]/30 shadow-2xl bg-black max-w-2xl w-full"
              >
                <img
                  src={MENU_POSTER_IMAGE}
                  alt="Liberty Grand Marquee Official Menu Poster"
                  className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-102"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white font-bold text-sm">
                  <Maximize2 className="w-6 h-6 text-[#E5C368]" />
                  <span>Click to Zoom Menu</span>
                </div>
              </div>

              <p className="text-xs text-slate-400 mt-4 text-center">
                * Rates are subject to market revision. For instant booking confirmation, call <strong className="text-[#E5C368]">0307-1505555</strong> or <strong className="text-[#E5C368]">0300-6144299</strong>.
              </p>
            </div>
          </div>
        )}

        {/* TAB 1: BANQUET PACKAGES A - I */}
        {activeTab === 'packages' && (
          <div>
            {/* Filter Controls Bar */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8 bg-[#0F251C] p-4 rounded-2xl border border-[#C5A059]/30">
              
              {/* Tier Filter Pills */}
              <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
                <span className="text-xs text-[#C5A059] font-bold uppercase tracking-wider mr-2 hidden sm:inline">
                  Filter:
                </span>
                {tiers.map((tier) => (
                  <button
                    key={tier}
                    onClick={() => setSelectedTier(tier)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                      selectedTier === tier
                        ? 'bg-[#C5A059] text-[#0B1B14] font-bold shadow-md'
                        : 'bg-white/5 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {tier}
                  </button>
                ))}
              </div>

              {/* Dish Search Input */}
              <div className="relative w-full md:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search dishes (e.g. Mutton, Fish)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#0B1B14] border border-[#C5A059]/30 focus:border-[#C5A059] text-xs text-white placeholder-slate-400 outline-none transition-all"
                />
              </div>

            </div>

            {/* Packages Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPackages.map((pkg) => (
                <div
                  key={pkg.id}
                  className={`relative rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 ${
                    pkg.popularTag
                      ? 'bg-gradient-to-b from-[#0F251C] to-[#0B1B14] border-2 border-[#C5A059] shadow-2xl shadow-[#C5A059]/15'
                      : 'bg-[#0F251C]/80 border border-[#C5A059]/25 hover:border-[#C5A059]/70 shadow-xl'
                  }`}
                >
                  {/* Popular Badge */}
                  {pkg.popularTag && (
                    <span className="absolute -top-3.5 right-6 px-3.5 py-1 rounded-full bg-gold-gradient text-[#0B1B14] text-[10px] font-extrabold uppercase tracking-widest shadow-md flex items-center gap-1">
                      <Sparkles className="w-3 h-3 fill-current" />
                      <span>Most Popular</span>
                    </span>
                  )}

                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-serif-luxury text-2xl font-bold text-[#E5C368]">
                        {pkg.code}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-md bg-white/5 border border-[#C5A059]/30 text-[10px] uppercase font-bold text-[#C5A059]">
                        {pkg.tier}
                      </span>
                    </div>

                    <h3 className="font-serif-luxury text-xl font-bold text-white mb-4 line-clamp-1">
                      {pkg.title}
                    </h3>

                    {/* Price Badge */}
                    <div className="bg-[#0B1B14] rounded-2xl p-4 border border-[#C5A059]/30 mb-6 flex items-baseline justify-between">
                      <div>
                        <span className="text-xs text-slate-400 block font-medium">Rate per head</span>
                        <span className="text-slate-300 text-xs">Desi Ghee upgrade available</span>
                      </div>
                      <div className="text-right">
                        <span className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#E5C368]">
                          Rs. {pkg.pricePerHead.toLocaleString()}
                        </span>
                        <span className="text-[11px] text-slate-400 block font-light -mt-1">
                          {pkg.taxNote}
                        </span>
                      </div>
                    </div>

                    {/* Dessert Count Highlight */}
                    <div className="text-xs font-semibold text-[#E5C368] mb-3 flex items-center gap-2 bg-[#C5A059]/10 px-3 py-1.5 rounded-lg border border-[#C5A059]/20">
                      <Cake className="w-3.5 h-3.5 text-[#C5A059]" />
                      <span>Includes {pkg.dessertCount}</span>
                    </div>

                    {/* Menu Dish Items List */}
                    <ul className="space-y-2 mb-8 text-xs text-slate-200">
                      {pkg.items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <Check className="w-3.5 h-3.5 text-[#C5A059] shrink-0 mt-0.5" />
                          <span className="font-light">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Select & Inquire Button */}
                  <button
                    onClick={() => handlePackageClick(pkg)}
                    className="w-full py-3.5 rounded-2xl bg-gold-gradient text-[#0B1B14] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-[#C5A059]/20 hover:brightness-110 active:scale-95 transition-all mt-auto"
                  >
                    <span>Book {pkg.code} Package</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: DESSERT SELECTION */}
        {activeTab === 'desserts' && (
          <div className="bg-[#0F251C] rounded-3xl p-8 border border-[#C5A059]/40 shadow-2xl">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
              <Cake className="w-6 h-6 text-[#E5C368]" />
              <div>
                <h3 className="font-serif-luxury text-2xl font-bold text-white">
                  Official Dessert Choices
                </h3>
                <p className="text-xs text-slate-300">
                  Select your preferred desserts according to your package allotment (1, 2, or 3 choices).
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {DESSERT_CHOICES.map((dessert, idx) => (
                <div
                  key={idx}
                  className="bg-[#0B1B14] p-4 rounded-xl border border-[#C5A059]/20 hover:border-[#C5A059] transition-colors flex items-center gap-3 group"
                >
                  <div className="w-8 h-8 rounded-full bg-gold-gradient text-[#0B1B14] font-bold text-xs flex items-center justify-center shrink-0">
                    {idx + 1}
                  </div>
                  <span className="font-serif-luxury text-base font-semibold text-white group-hover:text-[#E5C368] transition-colors">
                    {dessert}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: BEVERAGES & DRINKS */}
        {activeTab === 'drinks' && (
          <div className="bg-[#0F251C] rounded-3xl p-8 border border-[#C5A059]/40 shadow-2xl">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
              <Coffee className="w-6 h-6 text-[#E5C368]" />
              <div>
                <h3 className="font-serif-luxury text-2xl font-bold text-white">
                  Beverages, Soft Drinks & Tea Bar
                </h3>
                <p className="text-xs text-slate-300">
                  A-la-carte drink prices served per unit or per head during banquet functions.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {DRINKS_MENU.map((drink, idx) => (
                <div
                  key={idx}
                  className="bg-[#0B1B14] p-4 rounded-xl border border-[#C5A059]/20 flex items-center justify-between"
                >
                  <div>
                    <h4 className="font-serif-luxury text-base font-bold text-white">{drink.name}</h4>
                    {drink.badge && (
                      <span className="text-[10px] text-[#C5A059] font-medium">{drink.badge}</span>
                    )}
                  </div>
                  <div className="text-right">
                    <span className="font-serif-luxury text-xl font-bold text-[#E5C368]">
                      Rs. {drink.price}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: LIVE STATIONS & EXTRAS */}
        {activeTab === 'extras' && (
          <div className="bg-[#0F251C] rounded-3xl p-8 border border-[#C5A059]/40 shadow-2xl">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
              <Flame className="w-6 h-6 text-[#E5C368]" />
              <div>
                <h3 className="font-serif-luxury text-2xl font-bold text-white">
                  Live Cooking Stations & Special Add-Ons
                </h3>
                <p className="text-xs text-slate-300">
                  Elevate your event with live BBQ, Mutton Taka Tak, Bakra Sajji, and custom fruit/sweet bars.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {EXTRA_ADDONS.map((extra, idx) => (
                <div
                  key={idx}
                  className="bg-[#0B1B14] p-5 rounded-2xl border border-[#C5A059]/25 hover:border-[#C5A059] transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-serif-luxury text-lg font-bold text-white">{extra.name}</h4>
                      {extra.badge && (
                        <span className="px-2 py-0.5 rounded bg-[#C5A059]/20 text-[#E5C368] text-[9px] font-bold uppercase">
                          {extra.badge}
                        </span>
                      )}
                    </div>
                    {extra.unit && (
                      <span className="text-[11px] text-slate-400 block mb-3 font-light">Rate {extra.unit}</span>
                    )}
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-baseline justify-between">
                    <span className="text-xs text-slate-400">Price</span>
                    <span className="font-serif-luxury text-xl font-bold text-[#E5C368]">
                      Rs. {extra.price.toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: CATERING TERMS & RULES */}
        {activeTab === 'terms' && (
          <div className="bg-[#0F251C] rounded-3xl p-8 border border-[#C5A059]/40 shadow-2xl">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
              <ShieldAlert className="w-6 h-6 text-[#E5C368]" />
              <div>
                <h3 className="font-serif-luxury text-2xl font-bold text-white">
                  Official Marquee Terms, Timings & Security Policies
                </h3>
                <p className="text-xs text-slate-300">
                  Important guidelines provided by Liberty Grand Marquee management.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {MENU_POLICIES.map((policy, idx) => (
                <div key={idx} className="bg-[#0B1B14] p-6 rounded-2xl border border-[#C5A059]/30 space-y-3">
                  <span className="px-3 py-1 rounded-full bg-[#C5A059]/20 text-[#E5C368] text-[10px] font-bold uppercase tracking-wider inline-block">
                    {policy.highlight}
                  </span>
                  <h4 className="font-serif-luxury text-lg font-bold text-white">{policy.title}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed font-light">{policy.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* FULLSCREEN LIGHTBOX MODAL FOR ORIGINAL MENU CARD */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fade-in">
          <div className="relative max-w-4xl w-full my-auto flex flex-col items-center">
            {/* Close Button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute -top-12 right-0 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Poster Image */}
            <img
              src={MENU_POSTER_IMAGE}
              alt="Liberty Grand Marquee Full Menu Poster"
              className="w-full h-auto max-h-[85vh] object-contain rounded-2xl border-2 border-[#C5A059]"
              referrerPolicy="no-referrer"
            />

            <div className="mt-4 flex items-center gap-4">
              <a
                href={MENU_POSTER_IMAGE}
                download="Liberty_Grand_Marquee_Menu.jpg"
                className="px-6 py-3 rounded-full bg-gold-gradient text-[#0B1B14] font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-xl hover:brightness-110"
              >
                <Download className="w-4 h-4" />
                <span>Save Menu Image</span>
              </a>
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-6 py-3 rounded-full bg-white/10 text-white font-semibold text-xs uppercase tracking-wider hover:bg-white/20"
              >
                Close Viewer
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
