import React from 'react';
import { Star, MessageSquareQuote, ShieldCheck, Heart, ThumbsUp, Users, Award } from 'lucide-react';
import { CUSTOMER_REVIEWS } from '../data/venueData';

export const ReviewsSection: React.FC = () => {
  return (
    <section id="reviews" className="py-20 lg:py-28 bg-[#FAF9F6] text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div data-anim className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#9B7931] text-xs font-semibold uppercase tracking-widest mb-3">
            <MessageSquareQuote className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Honest Guest Testimonials</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-slate-900 mb-4">
            Guest <span className="text-gold-gradient italic">Reviews & Hospitality</span>
          </h2>
          <p className="text-slate-600 text-base font-normal">
            Read authentic feedback from families and guests who experienced our weddings, walimas, and celebrations at Liberty Grand Marquee.
          </p>
        </div>

        {/* Reputation Banner */}
        <div data-anim="zoom" className="bg-[#0F251C] rounded-3xl p-8 sm:p-10 text-white shadow-2xl border-2 border-[#C5A059] mb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left">
            <div>
              <div className="flex items-center justify-center md:justify-start gap-1 text-[#E5C368] mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-[#E5C368] stroke-none" />
                ))}
              </div>
              <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-white">
                Trusted by thousands of guests
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm mt-1">
                Faisalabad's top choice for grand marquee celebrations.
              </p>
            </div>

            <div className="border-y md:border-y-0 md:border-x border-white/10 py-6 md:py-0 md:px-8 text-center">
              <div className="font-serif-luxury text-4xl sm:text-5xl font-bold text-gold-gradient mb-1">
                2,700+
              </div>
              <div className="text-xs font-bold uppercase tracking-widest text-slate-300">
                Verified Reviews & Testimonials
              </div>
            </div>

            <div className="text-center md:text-right">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#C5A059]/20 text-[#E5C368] text-xs font-bold uppercase tracking-wider border border-[#C5A059]/40 mb-2">
                <Award className="w-4 h-4" />
                <span>10/10 Ambiance & Food</span>
              </div>
              <p className="text-xs text-slate-300">
                Cooperative staff, immaculate hygiene & tasty cuisine.
              </p>
            </div>
          </div>
        </div>

        {/* 3 Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CUSTOMER_REVIEWS.map((review) => (
            <div
              key={review.id}
              data-anim
              className="card-lift bg-white rounded-2xl p-8 shadow-xl border border-[#E5DBCB] hover:border-[#C5A059] flex flex-col justify-between relative group"
            >
              <div>
                {/* 5-Star Row */}
                <div className="flex items-center gap-1 text-[#C5A059] mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#C5A059] stroke-none" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-slate-800 text-base sm:text-lg font-serif-luxury italic leading-relaxed mb-6">
                  "{review.comment}"
                </p>
              </div>

              {/* Reviewer Details */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-900 text-sm">
                    — {review.name}
                  </div>
                  <div className="text-xs text-slate-500 font-light">
                    {review.eventType}
                  </div>
                </div>

                <div className="w-9 h-9 rounded-full bg-[#C5A059]/10 flex items-center justify-center text-[#9B7931] font-bold text-xs">
                  <ThumbsUp className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
