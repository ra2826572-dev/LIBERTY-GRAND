/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { HomeOverviewSection } from './components/HomeOverviewSection';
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
import { GoldenLogoIntro } from './components/GoldenLogoIntro';
import { PageId, getPageConfig, parsePageFromHash } from './navigation';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() =>
    parsePageFromHash(window.location.hash)
  );
  const pendingScrollRef = useRef<string | null>(null);

  const [preFilledDetails, setPreFilledDetails] = useState<{
    eventType?: string;
    guestCount?: string;
    catering?: string;
  }>({});

  const navigateTo = useCallback((page: PageId, scrollTargetId?: string) => {
    const config = getPageConfig(page);
    pendingScrollRef.current = scrollTargetId ?? null;

    if (window.location.hash !== config.hash) {
      window.location.hash = config.hash;
    }

    setCurrentPage((prev) => {
      if (prev === page) {
        if (scrollTargetId) {
          requestAnimationFrame(() => {
            document.getElementById(scrollTargetId)?.scrollIntoView({ behavior: 'smooth' });
          });
          pendingScrollRef.current = null;
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
      return page;
    });
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(parsePageFromHash(window.location.hash));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.title = getPageConfig(currentPage).title;

    const targetId = pendingScrollRef.current;
    pendingScrollRef.current = null;

    if (targetId) {
      const timer = window.setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [currentPage]);

  const handlePreFillBooking = (details: {
    eventType: string;
    guestCount: string;
    catering: string;
  }) => {
    setPreFilledDetails(details);
    navigateTo('contact', 'booking-form');
  };

  const handleSelectService = (serviceTitle: string) => {
    setPreFilledDetails((prev) => ({
      ...prev,
      eventType: serviceTitle,
    }));
    navigateTo('contact', 'booking-form');
  };

  const handleSelectMenuPackage = (packageTitle: string, price: number) => {
    setPreFilledDetails((prev) => ({
      ...prev,
      catering: `${packageTitle} (Rs. ${price.toLocaleString()}/head)`,
    }));
    navigateTo('contact', 'booking-form');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'about':
        return (
          <>
            <AboutSection onNavigate={navigateTo} />
            <WhyChooseUs />
          </>
        );
      case 'menu':
        return <MenuSection onSelectPackage={handleSelectMenuPackage} />;
      case 'venue':
        return (
          <>
            <VenueFeatures />
            <CapacityCalculator onPreFillBooking={handlePreFillBooking} />
          </>
        );
      case 'services':
        return <ServicesSection onSelectService={handleSelectService} />;
      case 'gallery':
        return <GallerySection />;
      case 'reviews':
        return <ReviewsSection />;
      case 'contact':
        return (
          <>
            <ContactBookingSection preFilledDetails={preFilledDetails} />
            <LocationSection />
          </>
        );
      case 'home':
      default:
        return (
          <>
            <Hero onNavigate={navigateTo} />
            <HomeOverviewSection onNavigate={navigateTo} />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-900 font-sans selection:bg-[#C5A059] selection:text-slate-950 flex flex-col">
      {/* Golden Logo Intro Overlay */}
      <GoldenLogoIntro />

      {/* Navigation Header */}
      <Navbar currentPage={currentPage} onNavigate={navigateTo} />

      {/* Active Page Content */}
      <main className="flex-1 overflow-x-clip">{renderPage()}</main>

      {/* Footer */}
      <Footer currentPage={currentPage} onNavigate={navigateTo} />

      {/* Floating Call & WhatsApp Buttons */}
      <FloatingWhatsApp />
    </div>
  );
}
