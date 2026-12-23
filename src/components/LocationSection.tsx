import React, { useState } from 'react';
import { MapPin, Navigation, Compass, Clock, ExternalLink, Copy, Check, MessageSquare } from 'lucide-react';
import { BUSINESS_INFO } from '../data/venueData';

export const LocationSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(BUSINESS_INFO.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="location" className="py-20 lg:py-28 bg-[#0F251C] text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Location Info & Hours */}
          <div data-anim="left" className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A059]/20 border border-[#C5A059]/40 text-[#E5C368] text-xs font-semibold uppercase tracking-widest mb-4">
              <MapPin className="w-3.5 h-3.5" />
              <span>Faisalabad Landmark</span>
            </div>

            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-white mb-6">
              Prime Location & <span className="text-gold-gradient italic">Directions</span>
            </h2>

            <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed mb-8">
              Liberty Grand Marquee is located in Millat Town on Ghona Road, offering convenient access from major expressways, Millat Road, and central Faisalabad.
            </p>

            {/* Address Card */}
            <div className="bg-[#0B1B14] rounded-2xl p-6 border border-[#C5A059]/40 shadow-xl space-y-4 mb-8">
              <div className="flex items-start justify-between gap-3.5">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#C5A059]/20 flex items-center justify-center text-[#E5C368] shrink-0 mt-1">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">Venue Address</h4>
                    <p className="text-sm text-slate-300 font-light mt-0.5">
                      {BUSINESS_INFO.address}
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleCopyAddress}
                  className="px-3 py-1.5 rounded-lg bg-[#C5A059]/10 hover:bg-[#C5A059]/20 text-[#E5C368] text-xs font-medium border border-[#C5A059]/30 transition-all shrink-0 flex items-center gap-1.5"
                  title="Copy Address"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>

              <div className="flex items-start gap-3.5 pt-3 border-t border-white/10">
                <div className="w-10 h-10 rounded-xl bg-[#C5A059]/20 flex items-center justify-center text-[#E5C368] shrink-0">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">Google Plus Code</h4>
                  <p className="text-sm text-[#E5C368] font-mono mt-0.5">
                    {BUSINESS_INFO.plusCode}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-3 border-t border-white/10">
                <div className="w-10 h-10 rounded-xl bg-[#C5A059]/20 flex items-center justify-center text-[#E5C368] shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">Business Hours</h4>
                  <p className="text-sm text-slate-300 font-light mt-0.5">
                    Monday – Sunday: 11:00 AM – 10:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-4 rounded-full bg-gold-gradient text-[#0B1B14] font-bold text-xs uppercase tracking-wider shadow-xl shadow-[#C5A059]/20 hover:brightness-110 active:scale-95 transition-all flex-1 justify-center"
              >
                <Navigation className="w-4 h-4 fill-current" />
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href={`https://wa.me/${BUSINESS_INFO.phoneRaw}?text=Assalam-o-Alaikum%21%20Please%20send%20me%20the%20exact%20Google%20Maps%20location%20of%20Liberty%20Grand%20Marquee.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-[#25D366]/20 hover:bg-[#25D366]/30 text-[#25D366] font-semibold text-xs uppercase tracking-wider border border-[#25D366]/40 transition-all justify-center"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Get Location on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Column: Embedded Interactive Google Map */}
          <div data-anim="right" className="lg:col-span-7">
            <div className="rounded-3xl overflow-hidden border-2 border-[#C5A059]/40 shadow-2xl bg-[#0B1B14] relative h-[420px] sm:h-[480px]">
              <iframe
                title="Liberty Grand Marquee Google Map Location"
                src={BUSINESS_INFO.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'contrast(1.05) saturate(1.1)' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              ></iframe>

              {/* Floating Overlay Badge on Map */}
              <div className="absolute top-4 left-4 p-3 rounded-xl glass-panel-dark text-white border border-[#C5A059]/40 shadow-lg hidden sm:flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gold-gradient flex items-center justify-center text-[#0B1B14]">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-xs text-white">Liberty Grand Marquee</div>
                  <div className="text-[10px] text-slate-300">Millat Town, Faisalabad</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
