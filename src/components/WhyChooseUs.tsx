import React from 'react';
import { Check, ShieldCheck, Award, HeartHandshake, Sparkles, Utensils, MapPin, Sparkle } from 'lucide-react';
import { WHY_CHOOSE_US_POINTS, IMAGES } from '../data/venueData';

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-[#0F251C] text-white relative overflow-hidden">
      {/* Background Accent Graphics */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#DFBA61]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Heading & 8 Points */}
          <div data-anim="left" className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A059]/20 border border-[#C5A059]/40 text-[#E5C368] text-xs font-semibold uppercase tracking-widest mb-4">
              <Award className="w-3.5 h-3.5" />
              <span>Unmatched Distinction</span>
            </div>

            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-white mb-6">
              Why Choose <span className="text-gold-gradient italic">Liberty Grand?</span>
            </h2>

            <p className="text-slate-300 text-base sm:text-lg font-light leading-relaxed mb-8">
              We understand that your wedding day or milestone event is a once-in-a-lifetime occasion. Here is why families across Faisalabad trust Liberty Grand Marquee to turn their moments into legends.
            </p>

            {/* 8 Checkpoints Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {WHY_CHOOSE_US_POINTS.map((point, idx) => (
                <div
                  key={idx}
                  data-anim
                  className="card-lift flex items-center gap-3.5 p-4 rounded-xl glass-panel-dark border border-[#C5A059]/30 hover:border-[#C5A059]"
                >
                  <div className="w-7 h-7 rounded-full bg-gold-gradient flex items-center justify-center shrink-0 shadow-md">
                    <Check className="w-4 h-4 text-[#0B1B14] stroke-[3]" />
                  </div>
                  <span className="text-sm font-semibold text-slate-100">{point}</span>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-2xl bg-[#0B1B14] border border-[#C5A059]/40 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#C5A059]/20 flex items-center justify-center text-[#E5C368] shrink-0">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">100% Commitment to Guest Satisfaction</h4>
                <p className="text-xs text-slate-300">Dedicated event coordinator assigned to every single function.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Feature Showcase */}
          <div data-anim="right" className="lg:col-span-5 relative">
            <div className="group relative rounded-3xl overflow-hidden border-2 border-[#C5A059]/50 shadow-2xl">
              <img
                src={IMAGES.seating}
                alt="Liberty Grand Table Setup"
                className="img-hover-zoom w-full h-[420px] sm:h-[480px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B14] via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl glass-panel-dark border border-[#C5A059]/40">
                <div className="text-[#E5C368] font-bold text-sm mb-1 uppercase tracking-wider flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  <span>The Liberty Grand Promise</span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed font-light">
                  Spotless hygiene, warm Pakistani hospitality, delectable royal cuisine, and punctual silver service for your honored guests.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
