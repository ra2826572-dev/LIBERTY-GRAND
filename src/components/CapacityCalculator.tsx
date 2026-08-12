import React, { useState } from 'react';
import { Calculator, Users, Utensils, Check, ArrowRight, Sparkles, Calendar } from 'lucide-react';

interface CapacityCalculatorProps {
  onPreFillBooking?: (details: { eventType: string; guestCount: string; catering: string }) => void;
}

export const CapacityCalculator: React.FC<CapacityCalculatorProps> = ({ onPreFillBooking }) => {
  const [eventType, setEventType] = useState<string>('Weddings (Barat)');
  const [guestCount, setGuestCount] = useState<number>(500);
  const [cateringType, setCateringType] = useState<string>('Royal Pakistani Buffet');

  const handleApplyEstimate = () => {
    if (onPreFillBooking) {
      onPreFillBooking({
        eventType,
        guestCount: `${guestCount} Guests`,
        catering: cateringType,
      });
    }
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 bg-[#FAF9F6] border-y border-[#E5DBCB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-2xl border border-[#C5A059]/40 relative overflow-hidden">
          {/* Subtle Accent Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#C5A059]/5 rounded-full blur-2xl pointer-events-none" />

          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C5A059]/10 text-[#9B7931] text-xs font-semibold uppercase tracking-widest mb-2">
              <Calculator className="w-3.5 h-3.5" />
              <span>Interactive Event Planner</span>
            </div>
            <h3 className="font-serif-luxury text-2xl sm:text-4xl font-bold text-slate-900">
              Estimate Your <span className="text-gold-gradient italic">Event Requirements</span>
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm">
              Tailor your event setup, guest count, and dining options to explore hall suitability.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Input Controls */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Event Type Select */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  1. Select Event Type
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {['Weddings (Barat)', 'Walima Reception', 'Mehndi Event', 'Engagement', 'Corporate Gala', 'Family Function'].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setEventType(type)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-semibold border text-center transition-all ${
                        eventType === type
                          ? 'bg-[#0F251C] text-white border-[#C5A059] shadow-md'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-[#C5A059]/50'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Guest Count Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    2. Estimated Guest Count
                  </label>
                  <span className="text-sm font-bold text-[#0F251C] bg-[#C5A059]/20 px-3 py-1 rounded-full border border-[#C5A059]/30">
                    {guestCount} Guests
                  </span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="1500"
                  step="50"
                  value={guestCount}
                  onChange={(e) => setGuestCount(Number(e.target.value))}
                  className="w-full accent-[#C5A059] cursor-pointer h-2 bg-slate-200 rounded-lg"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-medium mt-1">
                  <span>100 Guests</span>
                  <span>500 Guests</span>
                  <span>1,000 Guests</span>
                  <span>1,500+ Hall Capacity</span>
                </div>
              </div>

              {/* Catering Preference */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  3. Catering & Dining Preference
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    { label: 'Royal Pakistani Buffet', desc: 'Mutton Biryani, Kebab, Curries & Sweets' },
                    { label: 'Table Silver Service', desc: 'Courteous uniformed waiter table service' },
                    { label: 'Live BBQ & Continental', desc: 'Fresh live BBQ skewers & naan setup' },
                  ].map((cat) => (
                    <button
                      key={cat.label}
                      type="button"
                      onClick={() => setCateringType(cat.label)}
                      className={`p-3 rounded-xl text-left border transition-all ${
                        cateringType === cat.label
                          ? 'bg-[#0F251C] text-white border-[#C5A059] shadow-md'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-[#C5A059]/50'
                      }`}
                    >
                      <div className="text-xs font-bold mb-0.5">{cat.label}</div>
                      <div className="text-[10px] opacity-80 leading-tight">{cat.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Live Recommendation Summary Box */}
            <div className="lg:col-span-5 bg-[#0F251C] text-white rounded-2xl p-6 border-2 border-[#C5A059] shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-[#E5C368] font-semibold text-xs uppercase tracking-wider mb-3">
                  <Sparkles className="w-4 h-4" />
                  <span>Custom Venue Recommendation</span>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex items-start gap-3 pb-3 border-b border-white/10">
                    <Calendar className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs text-slate-300">Selected Event</div>
                      <div className="font-serif-luxury text-lg font-bold text-white">{eventType}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pb-3 border-b border-white/10">
                    <Users className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs text-slate-300">Guest Seating</div>
                      <div className="font-bold text-white text-base">
                        {guestCount} Guests — <span className="text-[#E5C368]">Full Hall Accommodation</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pb-3 border-b border-white/10">
                    <Utensils className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs text-slate-300">Dining Arrangement</div>
                      <div className="font-bold text-white text-sm">{cateringType}</div>
                    </div>
                  </div>
                </div>

                <ul className="space-y-2 mb-6 text-xs text-slate-200">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#C5A059]" />
                    <span>Includes Central HVAC Air Conditioning</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#C5A059]" />
                    <span>Dedicated Stage Décor & Lighting Setup</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#C5A059]" />
                    <span>VIP Table Waiter Service & Cleanliness</span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={handleApplyEstimate}
                className="w-full py-3.5 rounded-xl bg-gold-gradient text-[#0B1B14] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-[#C5A059]/20 hover:brightness-110 active:scale-95 transition-all"
              >
                <span>Proceed to Book This Plan</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
