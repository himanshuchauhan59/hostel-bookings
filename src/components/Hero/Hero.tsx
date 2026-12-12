import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowDown, 
  Sparkles, 
  CheckCircle2, 
  ChevronLeft, 
  ChevronRight, 
  ArrowRight,
  MapPin
} from 'lucide-react';
import { HOSTELS_DATA } from '../../data/hostels';

interface HeroProps {
  onOpenContact?: () => void;
}

const FEATURED_HOSTELS = HOSTELS_DATA.slice(0, 5);

export const Hero: React.FC<HeroProps> = ({ onOpenContact }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  // Auto-play interval (4.5s)
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % FEATURED_HOSTELS.length);
    }, 4500);

    return () => clearInterval(interval);
  }, [isPaused]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + FEATURED_HOSTELS.length) % FEATURED_HOSTELS.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % FEATURED_HOSTELS.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 45) {
      nextSlide();
    } else if (diff < -45) {
      prevSlide();
    }
    touchStartX.current = null;
  };

  const scrollToExplore = () => {
    const el = document.getElementById('explore-hostels');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const activeHostel = FEATURED_HOSTELS[currentSlide];

  return (
    <section 
      className="relative w-full min-h-[92vh] lg:min-h-screen overflow-hidden bg-forest-900 flex flex-col justify-between"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* 100% Full-Bleed Background Images touching screen edges */}
      {FEATURED_HOSTELS.map((hostel, index) => {
        const isActive = index === currentSlide;
        return (
          <div
            key={hostel.id}
            className={`absolute inset-0 w-full h-full transition-all duration-1000 ease-out ${
              isActive 
                ? 'opacity-100 scale-100 z-10' 
                : 'opacity-0 scale-105 pointer-events-none z-0'
            }`}
          >
            <img
              src={hostel.heroImage || hostel.coverImage}
              alt={hostel.name}
              className="w-full h-full object-cover"
              loading={index === 0 ? 'eager' : 'lazy'}
            />
            {/* Cinematic Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-black/30" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-transparent" />
          </div>
        );
      })}

      {/* Main Content Area Container with left clearance for vertical icon dock */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 lg:pl-20 xl:pl-16 pt-32 sm:pt-40 pb-16 flex-1 flex flex-col justify-center">
        <div className="max-w-3xl">
          {/* Subtle slide counter text without badge */}
          <div className="flex items-center gap-2 text-sage-200 text-xs sm:text-sm font-semibold tracking-widest uppercase mb-4">
            <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
            <span>Hostel Showcase {String(currentSlide + 1).padStart(2, '0')} of {String(FEATURED_HOSTELS.length).padStart(2, '0')}</span>
          </div>

          <h1 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.06] tracking-tight mb-5 text-balance">
            Your hostel deserves more than just an OTA listing.
          </h1>

          <p className="text-base sm:text-xl text-sage-100 font-normal leading-relaxed max-w-2xl mb-9">
            We build bespoke, fast-loading websites for backpacker hostels and boutique stays. Showcase your unique community vibe and turn travellers into direct WhatsApp bookings with zero commission.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 mb-9">
            <button
              onClick={scrollToExplore}
              className="btn-primary text-sm sm:text-base bg-terracotta hover:bg-terracotta-500 text-forest-900 font-bold border-none group px-6 py-3.5"
            >
              <span>Explore Live Demos</span>
              <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
            </button>

            <button
              onClick={onOpenContact}
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/25 text-sm sm:text-base font-semibold px-6 py-3.5 rounded-xl transition-all duration-200"
            >
              <Sparkles className="w-4 h-4 text-terracotta" />
              <span>Get Your Website</span>
            </button>

            <Link
              to={`/hostels/${activeHostel.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-terracotta transition-colors px-2 py-3"
            >
              <span>Preview {activeHostel.name}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Value points without badges */}
          <div className="flex flex-wrap items-center gap-6 sm:gap-8 pt-6 border-t border-white/15 text-xs sm:text-sm text-sage-200">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0" />
              <span>Zero OTA commissions</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0" />
              <span>Instant WhatsApp bookings</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0" />
              <span>Live in 7 to 10 days</span>
            </div>
          </div>
        </div>
      </div>

      {/* 100% Full-Width Bottom Bar touching screen edges */}
      <div className="relative z-20 w-full border-t border-white/15 bg-black/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 lg:pl-20 xl:pl-16 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          
          {/* Active Hostel Information */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8 text-white">
            <div>
              <div className="flex items-center gap-1.5 text-xs text-sage-300 font-medium">
                <MapPin className="w-3.5 h-3.5 text-terracotta shrink-0" />
                <span>{activeHostel.location}</span>
                <span>•</span>
                <span className="text-sage-300">{activeHostel.category}</span>
              </div>
              <Link
                to={`/hostels/${activeHostel.slug}`}
                className="font-heading text-lg sm:text-xl font-bold text-white hover:text-terracotta transition-colors"
              >
                {activeHostel.name}
              </Link>
            </div>

            <div className="hidden sm:block h-8 w-px bg-white/20" />

            <div>
              <span className="text-[10px] text-sage-300 block uppercase tracking-wider">Starting rate</span>
              <span className="font-heading text-base font-bold text-terracotta">
                {activeHostel.currency}{activeHostel.startingPrice.toLocaleString()} / night
              </span>
            </div>
          </div>

          {/* Slide Navigation Controls: Prev + Indicator Dots + Next */}
          <div className="flex items-center gap-3">
            <button
              onClick={prevSlide}
              aria-label="Previous hostel slide"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white text-white hover:text-forest backdrop-blur-md border border-white/20 flex items-center justify-center transition-all duration-200 active:scale-95 shadow-xs"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              {FEATURED_HOSTELS.map((hostel, idx) => (
                <button
                  key={hostel.id}
                  onClick={() => setCurrentSlide(idx)}
                  aria-label={`Go to ${hostel.name}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    idx === currentSlide
                      ? 'w-8 bg-terracotta'
                      : 'w-2.5 bg-white/30 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              aria-label="Next hostel slide"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white text-white hover:text-forest backdrop-blur-md border border-white/20 flex items-center justify-center transition-all duration-200 active:scale-95 shadow-xs"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};
