import React, { useState, useEffect } from 'react';
import { Phone, Calendar, Mail, Users, Send, CheckCircle2, Navigation, MessageSquare, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { BUSINESS_INFO } from '../data/venueData';
import { BookingFormData } from '../types';

interface ContactBookingSectionProps {
  preFilledDetails?: {
    eventType?: string;
    guestCount?: string;
    catering?: string;
  };
}

export const ContactBookingSection: React.FC<ContactBookingSectionProps> = ({ preFilledDetails }) => {
  const [formData, setFormData] = useState<BookingFormData>({
    fullName: '',
    phone: '',
    email: '',
    eventType: 'Weddings (Barat)',
    eventDate: '',
    numberOfGuests: '300-500 Guests',
    cateringPreference: 'Royal Pakistani Buffet',
    additionalMessage: '',
  });

  const [submitted, setSubmitted] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  useEffect(() => {
    if (preFilledDetails) {
      setFormData((prev) => ({
        ...prev,
        eventType: preFilledDetails.eventType || prev.eventType,
        numberOfGuests: preFilledDetails.guestCount || prev.numberOfGuests,
        cateringPreference: preFilledDetails.catering || prev.cateringPreference,
      }));
    }
  }, [preFilledDetails]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setErrorMsg('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.fullName.trim() || !formData.phone.trim()) {
      setErrorMsg('Please enter your full name and contact phone number.');
      return;
    }

    // Trigger celebratory gold confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#D4AF37', '#DFBA61', '#C5A059', '#1A2E26', '#FFFFFF'],
      });
    } catch (err) {
      // Ignore confetti fallback
    }

    setSubmitted(true);
  };

  const handleWhatsAppRedirect = () => {
    const text = encodeURIComponent(
      `Hello Liberty Grand Marquee! I would like to inquire about booking an event:\n\n` +
      `• Name: ${formData.fullName}\n` +
      `• Phone: ${formData.phone}\n` +
      `• Event Type: ${formData.eventType}\n` +
      `• Event Date: ${formData.eventDate || 'TBD'}\n` +
      `• Guests: ${formData.numberOfGuests}\n` +
      `• Catering: ${formData.cateringPreference}\n` +
      `• Message: ${formData.additionalMessage || 'None'}`
    );
    window.open(`https://wa.me/${BUSINESS_INFO.phoneRaw.replace(/^0/, '92')}?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#FAF9F6] text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div data-anim className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#9B7931] text-xs font-semibold uppercase tracking-widest mb-3">
            <Calendar className="w-3.5 h-3.5" />
            <span>Reservations & Inquiries</span>
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-slate-900 mb-4">
            Plan Your <span className="text-gold-gradient italic">Perfect Event</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg font-normal leading-relaxed">
            Ready to make your special occasion unforgettable? Contact Liberty Grand Marquee today to reserve your preferred date.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Direct Contact Details & Action Cards */}
          <div data-anim="left" className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="bg-[#0F251C] rounded-3xl p-8 text-white shadow-2xl border-2 border-[#C5A059] relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-[#C5A059]/10 rounded-full blur-2xl pointer-events-none" />

              <h3 className="font-serif-luxury text-2xl font-bold text-white mb-2">
                Liberty Grand Management
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm mb-6 font-light">
                Our cooperative booking team is available 7 days a week to answer your inquiries and schedule a private venue walkthrough.
              </p>

              {/* Direct Phone Highlight */}
              <div className="bg-[#0B1B14] rounded-2xl p-5 border border-[#C5A059]/40 mb-6">
                <div className="text-xs uppercase text-[#C5A059] font-bold tracking-wider mb-1">
                  Direct Inquiries & Bookings
                </div>
                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="font-serif-luxury text-3xl font-bold text-[#E5C368] hover:underline flex items-center gap-3"
                >
                  <Phone className="w-6 h-6 text-[#C5A059]" />
                  <span>{BUSINESS_INFO.phone}</span>
                </a>
                <div className="text-[11px] text-slate-400 mt-1">
                  Click to call directly on mobile or desktop
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="py-3 px-4 rounded-xl bg-gold-gradient text-[#0B1B14] font-bold text-xs uppercase tracking-wider text-center shadow-md hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Now</span>
                </a>

                <a
                  href="#booking-form"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="py-3 px-4 rounded-xl glass-panel-dark text-white font-semibold text-xs uppercase tracking-wider text-center border border-[#C5A059]/50 hover:bg-[#C5A059]/20 transition-all flex items-center justify-center gap-1.5"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book Event</span>
                </a>

                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-4 rounded-xl glass-panel-dark text-white font-semibold text-xs uppercase tracking-wider text-center border border-[#C5A059]/50 hover:bg-[#C5A059]/20 transition-all flex items-center justify-center gap-1.5"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Directions</span>
                </a>
              </div>
            </div>

            {/* Business Hours Summary Box */}
            <div className="bg-white rounded-3xl p-6 shadow-xl border border-[#E5DBCB]">
              <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Venue Operating Hours</span>
              </h4>
              <div className="space-y-2 text-xs text-slate-600">
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="font-medium text-slate-800">Monday – Sunday</span>
                  <span className="font-bold text-[#0F251C]">11:00 AM – 10:00 PM</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="font-medium text-slate-800">Location</span>
                  <span className="text-slate-600">196 Ghona Road, Millat Town</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Booking Form Container */}
          <div id="booking-form" data-anim="right" className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-2xl border border-[#C5A059]/30 relative">
              
              <div className="mb-6 pb-4 border-b border-slate-100">
                <h3 className="font-serif-luxury text-2xl font-bold text-slate-900">
                  Event Inquiry & Reservation Form
                </h3>
                <p className="text-xs text-slate-500">
                  Fill out the details below and our event coordinator will confirm venue availability immediately.
                </p>
              </div>

              {submitted ? (
                <div className="py-12 px-6 text-center bg-[#FAF9F6] rounded-2xl border border-[#C5A059]/40">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-serif-luxury text-2xl font-bold text-slate-900 mb-2">
                    Thank You, {formData.fullName}!
                  </h4>
                  <p className="text-slate-600 text-sm max-w-md mx-auto mb-6">
                    Your event inquiry for <strong className="text-slate-900">{formData.eventType}</strong> has been received successfully. Our management team will call you shortly at <strong className="text-slate-900">{formData.phone}</strong>.
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button
                      onClick={handleWhatsAppRedirect}
                      className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#25D366] text-white font-bold text-xs uppercase tracking-wider hover:brightness-110 shadow-md flex items-center justify-center gap-2"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Send via WhatsApp Fast Chat</span>
                    </button>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="w-full sm:w-auto px-6 py-3 rounded-full bg-slate-200 text-slate-800 font-semibold text-xs uppercase tracking-wider hover:bg-slate-300"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {errorMsg && (
                    <div className="p-3.5 rounded-xl bg-red-50 text-red-700 border border-red-200 text-xs font-semibold flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="e.g. Muhammad Ali"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/20 text-sm outline-none transition-all"
                      />
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="0300-1234567"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/20 text-sm outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Email */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="yourname@domain.com"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/20 text-sm outline-none transition-all"
                      />
                    </div>

                    {/* Event Type */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Event Type
                      </label>
                      <select
                        name="eventType"
                        value={formData.eventType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/20 text-sm outline-none transition-all bg-white"
                      >
                        <option value="Weddings (Barat)">Weddings (Barat)</option>
                        <option value="Walima Reception">Walima Reception</option>
                        <option value="Mehndi Event">Mehndi Event</option>
                        <option value="Engagement">Engagement</option>
                        <option value="Receptions">Receptions</option>
                        <option value="Family Celebrations">Family Celebrations</option>
                        <option value="Corporate Events">Corporate Events</option>
                        <option value="Private Events">Private Events</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Event Date */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Target Event Date
                      </label>
                      <input
                        type="date"
                        name="eventDate"
                        value={formData.eventDate}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/20 text-sm outline-none transition-all bg-white"
                      />
                    </div>

                    {/* Number of Guests */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Expected Number of Guests
                      </label>
                      <select
                        name="numberOfGuests"
                        value={formData.numberOfGuests}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/20 text-sm outline-none transition-all bg-white"
                      >
                        <option value="100 - 300 Guests">100 - 300 Guests</option>
                        <option value="300 - 500 Guests">300 - 500 Guests</option>
                        <option value="500 - 800 Guests">500 - 800 Guests</option>
                        <option value="800 - 1200 Guests">800 - 1200 Guests</option>
                        <option value="1200 - 1500+ Guests">1200 - 1500+ Guests (Full Hall)</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Additional Message / Décor Preferences
                    </label>
                    <textarea
                      name="additionalMessage"
                      rows={3}
                      value={formData.additionalMessage}
                      onChange={handleChange}
                      placeholder="Tell us about your specific stage requirements, catering menu preferences, or special requests..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/20 text-sm outline-none transition-all"
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-gold-gradient text-[#0B1B14] font-bold text-sm uppercase tracking-wider shadow-xl shadow-[#C5A059]/30 hover:brightness-110 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Booking Request</span>
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
