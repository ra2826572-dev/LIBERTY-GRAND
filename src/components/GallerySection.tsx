import React, { useState } from 'react';
import { Camera, X, ChevronLeft, ChevronRight, Maximize2, Sparkles } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/venueData';
import { GalleryItem } from '../types';

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'exterior', label: 'Exterior & Entrance' },
    { id: 'interior', label: 'Grand Hall' },
    { id: 'stage', label: 'Stage & Décor' },
    { id: 'dining', label: 'Dining & Catering' },
    { id: 'setup', label: 'Table Setup' },
  ];

  const filteredItems = activeCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  };

  const prevImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-[#0B1B14] text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div data-anim className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A059]/20 border border-[#C5A059]/40 text-[#E5C368] text-xs font-semibold uppercase tracking-widest mb-3">
            <Camera className="w-3.5 h-3.5" />
            <span>Visual Tour</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-white mb-4">
            Venue <span className="text-gold-gradient italic">Photo Gallery</span>
          </h2>
          <p className="text-slate-300 text-base font-light">
            Explore the captivating elegance of Liberty Grand Marquee — from grand entrance archways to crystal chandeliers and royal stage setups.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-gold-gradient text-[#0B1B14] shadow-lg shadow-[#C5A059]/20 scale-105'
                  : 'glass-panel-dark text-slate-300 hover:text-white border border-[#C5A059]/20'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              data-anim="zoom"
              onClick={() => openLightbox(idx)}
              className="card-lift group relative rounded-2xl overflow-hidden border border-[#C5A059]/30 bg-[#0F251C] cursor-pointer shadow-xl hover:border-[#C5A059]"
            >
              <div className="h-64 sm:h-72 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Gradient Overlay & Details */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity flex flex-col justify-end p-5">
                <div className="flex items-center justify-between text-white">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#E5C368] mb-1 block">
                      {item.category}
                    </span>
                    <h3 className="font-serif-luxury text-lg font-bold">
                      {item.title}
                    </h3>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[#C5A059]/30 flex items-center justify-center shrink-0 group-hover:bg-[#C5A059] group-hover:text-[#0B1B14] transition-all">
                    <Maximize2 className="w-4 h-4 text-white group-hover:text-[#0B1B14]" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4">
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={prevImage}
            className="absolute left-4 sm:left-8 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Previous Image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextImage}
            className="absolute right-4 sm:right-8 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Next Image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="max-w-4xl max-h-[85vh] flex flex-col items-center">
            <img
              src={filteredItems[lightboxIndex].image}
              alt={filteredItems[lightboxIndex].title}
              className="max-h-[70vh] w-auto object-contain rounded-xl border border-[#C5A059]/40 shadow-2xl mb-4"
              referrerPolicy="no-referrer"
            />
            <div className="text-center px-4">
              <h3 className="font-serif-luxury text-xl sm:text-2xl font-bold text-white mb-1">
                {filteredItems[lightboxIndex].title}
              </h3>
              <p className="text-slate-300 text-sm max-w-xl font-light">
                {filteredItems[lightboxIndex].description}
              </p>
              <div className="text-xs text-[#E5C368] font-mono mt-2">
                Image {lightboxIndex + 1} of {filteredItems.length}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
