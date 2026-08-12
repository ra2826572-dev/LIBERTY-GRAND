/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { MenuSection } from './components/MenuSection';
import { VenueFeatures } from './components/VenueFeatures';
import { ServicesSection } from './components/ServicesSection';
import { CapacityCalculator } from './components/CapacityCalculator';
import { GallerySection } from './components/GallerySection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ReviewsSection } from './components/ReviewsSection';
import { LocationSection } from './components/LocationSection';
import { ContactBookingSection } from './components/ContactBookingSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  const [preFilledDetails, setPreFilledDetails] = useState<{
    eventType?: string;
    guestCount?: string;
    catering?: string;
  }>({});

  const handlePreFillBooking = (details: { eventType: string; guestCount: string; catering: string }) => {
    setPreFilledDetails(details);
  };

  const handleSelectService = (serviceTitle: string) => {
    setPreFilledDetails((prev) => ({
      ...prev,
      eventType: serviceTitle,
    }));
  };

  const handleSelectMenuPackage = (packageTitle: string, price: number) => {
    setPreFilledDetails((prev) => ({
      ...prev,
      catering: `${packageTitle} (Rs. ${price.toLocaleString()}/head)`,
    }));
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-900 font-sans selection:bg-[#C5A059] selection:text-slate-950 flex flex-col">
      {/* Navigation Header */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Full-Screen Hero */}
        <Hero />

        {/* About Section: Where Elegance Meets Celebration */}
        <AboutSection />

        {/* Official Liberty Grand Menu Section & Poster */}
        <MenuSection onSelectPackage={handleSelectMenuPackage} />

        {/* Venue Features: 8 Interactive Cards */}
        <VenueFeatures />

        {/* Services & Event Types */}
        <ServicesSection onSelectService={handleSelectService} />

        {/* Interactive Venue Estimator & Planner */}
        <CapacityCalculator onPreFillBooking={handlePreFillBooking} />

        {/* High-Resolution Photo Gallery & Lightbox */}
        <GallerySection />

        {/* Why Choose Liberty Grand? */}
        <WhyChooseUs />

        {/* Customer Reviews & Reputation */}
        <ReviewsSection />

        {/* Location, Plus Code & Directions */}
        <LocationSection />

        {/* Contact & Booking Inquiry Form */}
        <ContactBookingSection preFilledDetails={preFilledDetails} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Call & WhatsApp Buttons */}
      <FloatingWhatsApp />
    </div>
  );
}
