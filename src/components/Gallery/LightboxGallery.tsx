import React, { useState, useEffect, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { X, ChevronLeft, ChevronRight, Maximize2, Grid, Sparkles } from 'lucide-react';
import { GalleryItem } from '../../types/hostel';

interface LightboxGalleryProps {
  items: GalleryItem[];
  hostelName: string;
}

export const LightboxGallery: React.FC<LightboxGalleryProps> = ({ items, hostelName }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'exterior', label: 'Exterior & Views' },
    { id: 'rooms', label: 'Dorms & Rooms' },
    { id: 'cafe', label: 'Cafe & Rooftop' },
    { id: 'common', label: 'Common Lounges' },
    { id: 'activities', label: 'Experiences & Vibes' },
  ];

  const filteredItems = selectedCategory === 'all'
    ? items
    : items.filter(item => item.category === selectedCategory);

  // Initialize Embla Carousel with Autoplay plugin
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { 
      loop: filteredItems.length > 3, 
      align: 'start', 
      skipSnaps: false,
      dragFree: false
    },
    [Autoplay({ delay: 3500, stopOnInteraction: false, stopOnMouseEnter: true })]
  );

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback((index: number) => {
    if (emblaApi) emblaApi.scrollTo(index);
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);

    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect, filteredItems.length]);

  // Reset to first slide when category changes
  useEffect(() => {
    if (emblaApi) {
      emblaApi.scrollTo(0);
      emblaApi.reInit();
    }
  }, [selectedCategory, emblaApi]);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeIndex === null) return;
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') handleLightboxNext();
      if (e.key === 'ArrowLeft') handleLightboxPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, filteredItems.length]);

  const handleLightboxPrev = () => {
    if (activeIndex === null) return;
    setActiveIndex((prev) => (prev! > 0 ? prev! - 1 : filteredItems.length - 1));
  };

  const handleLightboxNext = () => {
    if (activeIndex === null) return;
    setActiveIndex((prev) => (prev! < filteredItems.length - 1 ? prev! + 1 : 0));
  };

  return (
    <div className="w-full">
      {/* Category Tabs & Carousel Controls Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        
        {/* Category Filters (without badge numbers) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => {
            const count = cat.id === 'all' 
              ? items.length 
              : items.filter(i => i.category === cat.id).length;
            
            if (count === 0 && cat.id !== 'all') return null;

            const isActive = selectedCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 shrink-0 ${
                  isActive
                    ? 'bg-forest text-ivory shadow-soft'
                    : 'bg-white text-charcoal hover:bg-forest/5 border border-forest/10'
                }`}
              >
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Carousel Arrow Buttons */}
        <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
          <button
            onClick={scrollPrev}
            aria-label="Previous photos"
            className="w-10 h-10 rounded-xl bg-white hover:bg-forest hover:text-white text-forest border border-forest/15 shadow-xs flex items-center justify-center transition-all duration-200 active:scale-95"
          >
            <ChevronLeft className="w-5 h-5 -ml-0.5" />
          </button>
          <button
            onClick={scrollNext}
            aria-label="Next photos"
            className="w-10 h-10 rounded-xl bg-white hover:bg-forest hover:text-white text-forest border border-forest/15 shadow-xs flex items-center justify-center transition-all duration-200 active:scale-95"
          >
            <ChevronRight className="w-5 h-5 -mr-0.5" />
          </button>
        </div>
      </div>

      {/* Embla Carousel Viewport */}
      <div className="relative overflow-hidden rounded-2xl" ref={emblaRef}>
        <div className="flex -ml-5">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] pl-5 min-w-0"
            >
              <div
                onClick={() => setActiveIndex(index)}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-forest-900 cursor-pointer shadow-soft hover:shadow-card-hover border border-forest/10 transition-all duration-300"
              >
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />

                {/* Subtle Gradient & Caption on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                  <div className="flex items-center justify-between text-white">
                    <p className="text-sm font-semibold drop-shadow truncate pr-2">
                      {item.title}
                    </p>
                    <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0 group-hover:bg-white group-hover:text-forest transition-colors">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Carousel Progress Dots */}
      {scrollSnaps.length > 1 && (
        <div className="flex items-center justify-center gap-2 mt-6">
          {scrollSnaps.map((_, idx) => (
            <button
              key={idx}
              onClick={() => scrollTo(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === selectedIndex
                  ? 'w-7 bg-terracotta'
                  : 'w-2 bg-forest/20 hover:bg-forest/40'
              }`}
            />
          ))}
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      {activeIndex !== null && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-200"
          onClick={() => setActiveIndex(null)}
        >
          {/* Top Bar Controls */}
          <div 
            className="absolute top-5 left-5 right-5 flex items-center justify-between text-white z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <span className="font-heading text-lg font-bold text-ivory">
                {hostelName}
              </span>
              <span className="text-xs text-white/70">
                {activeIndex + 1} of {filteredItems.length}
              </span>
            </div>
            
            <button
              onClick={() => setActiveIndex(null)}
              className="p-2.5 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors"
              aria-label="Close image gallery"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Previous Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleLightboxPrev();
            }}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/30 text-white transition-colors z-10 hidden sm:flex items-center justify-center"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Main Large Image */}
          <div 
            className="max-w-5xl max-h-[82vh] flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={filteredItems[activeIndex].url}
              alt={filteredItems[activeIndex].title}
              className="max-w-full max-h-[75vh] object-contain rounded-xl shadow-2xl"
            />
            <p className="text-white/90 text-center text-sm font-semibold mt-4">
              {filteredItems[activeIndex].title}
            </p>
          </div>

          {/* Next Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleLightboxNext();
            }}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/30 text-white transition-colors z-10 hidden sm:flex items-center justify-center"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </div>
  );
};
