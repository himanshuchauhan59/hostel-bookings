import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  MapPin, 
  Star, 
  MessageCircle, 
  Phone, 
  Mail, 
  Clock, 
  Calendar, 
  Sparkles, 
  ArrowLeft, 
  ExternalLink, 
  Check, 
  Users, 
  Bed, 
  Compass, 
  Navigation,
  ChevronRight,
  Shield,
  Coffee,
  Heart,
  Info,
  BedDouble,
  Image
} from 'lucide-react';
import { HOSTELS_DATA } from '../../data/hostels';
import { Hostel } from '../../types/hostel';
import { RoomCard } from '../../components/RoomCard/RoomCard';
import { LightboxGallery } from '../../components/Gallery/LightboxGallery';
import { DynamicIcon } from '../../components/DynamicIcon';
import { AgencyFloatingBar } from '../../components/AgencyFloatingBar/AgencyFloatingBar';
import { 
  getGeneralHostelEnquiryUrl, 
  getGroupBookingEnquiryUrl, 
  buildWhatsAppUrl 
} from '../../utils/whatsapp';

const HOSTEL_NAV_LINKS = [
  { label: 'About', id: 'about', icon: Info },
  { label: 'Rooms & Dorms', id: 'rooms', icon: BedDouble },
  { label: 'Facilities', id: 'facilities', icon: Coffee },
  { label: 'Experiences', id: 'experiences', icon: Sparkles },
  { label: 'Gallery', id: 'gallery', icon: Image },
  { label: 'Location', id: 'location', icon: MapPin },
];

export const HostelDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [activePropertySection, setActivePropertySection] = useState<string | null>(null);

  // Scroll to top on slug change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // Track active section as user scrolls
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'rooms', 'facilities', 'experiences', 'gallery', 'location'];
      let current: string | null = null;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 250 && rect.bottom >= 150) {
            current = id;
            break;
          }
        }
      }
      setActivePropertySection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const hostel: Hostel | undefined = HOSTELS_DATA.find((h) => h.slug === slug);

  if (!hostel) {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center p-6 text-center">
        <div className="max-w-md bg-white p-8 rounded-3xl border border-forest/15 shadow-elevated">
          <Compass className="w-12 h-12 text-terracotta mx-auto mb-4" />
          <h2 className="font-heading text-2xl font-bold text-forest mb-2">
            Hostel Demo Not Found
          </h2>
          <p className="text-xs sm:text-sm text-charcoal-400 mb-6">
            The hostel demo you are looking for doesn't exist or has moved. Explore our 8 active demo properties.
          </p>
          <Link
            to="/#explore-hostels"
            className="inline-flex items-center gap-2 bg-forest text-ivory text-sm font-semibold px-5 py-2.5 rounded-xl shadow-soft"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to All Demos</span>
          </Link>
        </div>
      </div>
    );
  }

  const generalWhatsAppUrl = getGeneralHostelEnquiryUrl(
    hostel.whatsappNumber,
    hostel.name,
    hostel.location
  );

  const groupWhatsAppUrl = getGroupBookingEnquiryUrl(
    hostel.whatsappNumber,
    hostel.name
  );

  const scrollToPropertySection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      {/* Agency Demo Notification Bar & Floating Badge */}
      <AgencyFloatingBar hostelName={hostel.name} />

      {/* A. Property Official Header */}
      <header className="sticky top-8 sm:top-9 z-30 bg-white/95 backdrop-blur-md border-b border-forest/10 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-3.5">
            {/* Property Brand Logo */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-forest text-terracotta flex items-center justify-center font-heading font-bold text-base shadow-xs">
                {hostel.name.charAt(0)}
              </div>
              <div className="flex flex-col">
                <span className="font-heading text-lg sm:text-xl font-bold text-forest leading-tight">
                  {hostel.name}
                </span>
                <span className="text-[10px] font-semibold text-sage-600 tracking-wider uppercase">
                  {hostel.city} • Official Guest Website
                </span>
              </div>
            </div>

            {/* Header Right Action */}
            <div className="flex items-center gap-3">
              <a
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold px-3.5 py-2 rounded-xl transition-all shadow-sm active:scale-95"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>Enquire via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Property Left Vertical Navigation Dock - Icons Only (Desktop) */}
      <aside
        aria-label="Hostel Navigation"
        className="fixed left-3 xl:left-4 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-1 p-1 bg-white/90 backdrop-blur-md rounded-xl border border-forest/10 shadow-soft transition-all duration-300"
      >
        <div className="flex flex-col gap-1">
          {HOSTEL_NAV_LINKS.map((link) => {
            const Icon = link.icon;
            const isActive = activePropertySection === link.id;
            return (
              <button
                key={link.label}
                onClick={() => scrollToPropertySection(link.id)}
                aria-label={link.label}
                className={`relative group w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 ${
                  isActive
                    ? 'bg-forest text-ivory shadow-xs'
                    : 'text-charcoal-500 hover:text-forest hover:bg-forest/5'
                }`}
              >
                <Icon
                  className={`w-4 h-4 transition-colors duration-200 ${
                    isActive ? 'text-terracotta' : 'text-charcoal-500 group-hover:text-forest'
                  }`}
                  strokeWidth={1.6}
                />

                {/* Regular font weight hover tooltip */}
                <div className="absolute left-full ml-2.5 px-2.5 py-1 bg-forest text-ivory text-xs font-normal rounded-md whitespace-nowrap shadow-soft pointer-events-none opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 z-50">
                  {link.label}
                  <div className="absolute top-1/2 -left-1 -translate-y-1/2 border-4 border-transparent border-r-forest" />
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* B. Property Hero Section */}
      <section className="relative h-[560px] sm:h-[640px] w-full overflow-hidden flex items-end">
        {/* Background Hero Photography */}
        <img
          src={hostel.heroImage}
          alt={hostel.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Editorial Vignette & Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/25" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pl-20 xl:pl-8 pb-12 sm:pb-16 w-full text-white">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 text-sm text-sage-200 mb-3 font-semibold">
              <span>{hostel.location}</span>
              <span>•</span>
              <span>{hostel.category}</span>
            </div>

            {/* Hostel Title */}
            <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-3">
              {hostel.name}
            </h1>

            {/* Tagline */}
            <p className="font-heading italic text-lg sm:text-xl text-sage-100 mb-4 font-normal">
              "{hostel.tagline}"
            </p>

            {/* Location & Intro */}
            <div className="flex items-center gap-2 text-xs sm:text-sm text-ivory-200 mb-6">
              <MapPin className="w-4 h-4 text-terracotta shrink-0" />
              <span>{hostel.location}</span>
            </div>

            {/* Price & Primary WhatsApp Booking CTA */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-2">
              <div className="bg-black/40 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/10">
                <span className="text-[11px] text-white/70 block uppercase tracking-wider">Dorm Rates From</span>
                <div className="flex items-baseline gap-1">
                  <span className="font-heading text-2xl font-bold text-white">
                    {hostel.currency}{hostel.startingPrice.toLocaleString()}
                  </span>
                  <span className="text-xs text-white/70">/ night</span>
                </div>
              </div>

              <a
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm sm:text-base px-6 py-3.5 rounded-2xl transition-all shadow-luxury active:scale-95"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Check Availability on WhatsApp</span>
              </a>

              <button
                onClick={() => scrollToPropertySection('rooms')}
                className="bg-white/20 hover:bg-white/30 backdrop-blur-md text-white text-xs sm:text-sm font-semibold px-5 py-3.5 rounded-2xl border border-white/20 transition-all"
              >
                View Rooms & Rates
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Vibe Badges Strip */}
      <section className="bg-forest text-ivory py-4 border-y border-forest-600/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pl-20 xl:pl-8">
          <div className="flex items-center justify-between overflow-x-auto gap-4 scrollbar-none text-xs font-semibold">
            <span className="text-terracotta font-bold uppercase tracking-wider text-[11px] shrink-0">
              Property Highlights:
            </span>
            {hostel.vibeBadges.map((badge, idx) => (
              <span key={idx} className="inline-flex items-center gap-1.5 shrink-0 text-sage-100">
                <Check className="w-3.5 h-3.5 text-terracotta" />
                <span>{badge}</span>
              </span>
            ))}
            <div className="hidden lg:flex items-center gap-3 text-sage-200 shrink-0">
              <span>Check-in: {hostel.checkInTime}</span>
              <span>•</span>
              <span>Check-out: {hostel.checkOutTime}</span>
            </div>
          </div>
        </div>
      </section>

      {/* D. About the Hostel */}
      <section id="about" className="py-20 sm:py-28 bg-white border-b border-forest/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pl-20 xl:pl-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Story Paragraphs */}
            <div className="lg:col-span-7 space-y-5">
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-forest leading-tight">
                Welcome to {hostel.name}
              </h2>

              <div className="space-y-4 text-charcoal-400 text-sm sm:text-base leading-relaxed">
                {hostel.fullDescription.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {/* Host / Reception Quick Contact Card */}
              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-ivory border border-forest/10 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-forest-50 text-forest flex items-center justify-center">
                    <Clock className="w-5 h-5 text-forest" />
                  </div>
                  <div>
                    <p className="text-xs text-charcoal-400">Reception Timings</p>
                    <p className="text-sm font-bold text-forest">24/7 Front Desk</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-ivory border border-forest/10 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#25D366]/15 text-[#128C7E] flex items-center justify-center">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-charcoal-400">Direct Contact</p>
                    <p className="text-sm font-bold text-charcoal">{hostel.phone}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Visual Feature Grid */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-luxury overflow-hidden shadow-elevated border-4 border-ivory">
                <img
                  src={hostel.coverImage}
                  alt={`${hostel.name} property exterior and ambiance`}
                  className="w-full h-[400px] sm:h-[480px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900/80 via-transparent to-transparent" />
                
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <p className="text-xs uppercase tracking-wider text-terracotta font-semibold">
                    The {hostel.name} Experience
                  </p>
                  <p className="font-heading text-xl font-bold mt-1">
                    Book Direct for Best Guaranteed Rates
                  </p>
                  <p className="text-xs text-ivory-200 mt-0.5">
                    No hidden service fees • Free luggage storage • Instant confirmation
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* E. Rooms & Accommodation */}
      <section id="rooms" className="py-20 sm:py-28 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pl-20 xl:pl-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-forest leading-tight">
              Comfortable Pods & Private Stays
            </h2>
            <p className="text-charcoal-400 text-sm sm:text-base mt-3 max-w-2xl mx-auto leading-relaxed">
              Every bed is outfitted with high-density mattresses, crisp linens, personal reading lights, charging ports, and secure lockers. Click any room to enquire directly on WhatsApp.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {hostel.rooms.map((room) => (
              <RoomCard
                key={room.id}
                room={room}
                hostelName={hostel.name}
                whatsappNumber={hostel.whatsappNumber}
                currency={hostel.currency}
              />
            ))}
          </div>

          {/* Group Booking Callout */}
          <div className="mt-14 bg-white rounded-3xl p-6 sm:p-8 border border-forest/10 shadow-soft flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-terracotta/20 text-terracotta-700 flex items-center justify-center shrink-0">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-heading text-xl font-bold text-forest">
                  Planning a Group Stay or Dorm Takeover?
                </h4>
                <p className="text-xs sm:text-sm text-charcoal-400 mt-0.5">
                  Travelling with 6+ friends or planning a workation retreat? We offer custom dorm takeovers and meal packages.
                </p>
              </div>
            </div>

            <a
              href={groupWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-forest hover:bg-forest-600 text-ivory text-xs sm:text-sm font-semibold px-5 py-3 rounded-xl transition-all shadow-soft shrink-0"
            >
              <MessageCircle className="w-4 h-4 text-terracotta" />
              <span>Enquire for Group Discount</span>
            </a>
          </div>
        </div>
      </section>

      {/* E2. Facilities & Amenities */}
      <section id="facilities" className="py-20 sm:py-28 bg-white border-y border-forest/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pl-20 xl:pl-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-forest leading-tight">
              Facilities & Amenities
            </h2>
            <p className="text-charcoal-400 text-sm sm:text-base mt-3 max-w-2xl mx-auto leading-relaxed">
              Everything you need for a comfortable stay, seamless remote workation, and memorable social connections.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
            {hostel.amenities.map((amenity) => (
              <div
                key={amenity.id}
                className={`p-4 sm:p-5 rounded-2xl border transition-all text-center flex flex-col items-center justify-center gap-2.5 ${
                  amenity.highlight
                    ? 'bg-forest-50/60 border-forest/20 shadow-xs'
                    : 'bg-ivory/50 border-forest/10'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-white text-forest shadow-xs flex items-center justify-center">
                  <DynamicIcon name={amenity.iconName} className="w-5 h-5 text-terracotta" />
                </div>
                <span className="text-xs font-bold text-forest leading-tight">
                  {amenity.label}
                </span>
                {amenity.highlight && (
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-terracotta-700">
                    Complimentary
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F. Experiences & Activities */}
      <section id="experiences" className="py-20 sm:py-28 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pl-20 xl:pl-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-forest leading-tight">
                Curated Experiences
              </h2>
              <p className="text-charcoal-400 text-sm sm:text-base mt-3 max-w-2xl leading-relaxed">
                Connect with fellow travellers through our daily guided trails, sunset yoga sessions, and evening culinary masterclasses.
              </p>
            </div>
            
            <a
              href={buildWhatsAppUrl(hostel.whatsappNumber, `Hi ${hostel.name}! Could you please share the schedule of upcoming activities and treks this week?`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-forest hover:text-terracotta transition-colors shrink-0"
            >
              <span>Ask for this week's event schedule</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
            {hostel.experiences.map((exp) => (
              <div 
                key={exp.id} 
                className="bg-white rounded-2xl overflow-hidden border border-forest/10 shadow-soft hover:shadow-elevated transition-all flex flex-col group"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-forest/5">
                  <img
                    src={exp.image}
                    alt={exp.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-sm text-white text-[11px] font-medium px-2 py-0.5 rounded-md">
                    {exp.duration}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-heading text-lg font-bold text-forest group-hover:text-terracotta transition-colors">
                      {exp.title}
                    </h4>
                    <p className="text-xs text-charcoal-400 mt-2 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>

                  <a
                    href={buildWhatsAppUrl(hostel.whatsappNumber, `Hi ${hostel.name}! I'd love to join the ${exp.title} experience. Could you share timings and details?`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 pt-3 border-t border-forest/5 flex items-center justify-between text-xs font-semibold text-[#128C7E] hover:text-[#0a574e] transition-colors"
                  >
                    <span>Enquire & Reserve Spot</span>
                    <MessageCircle className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* C. Image Gallery with Lightbox */}
      <section id="gallery" className="py-20 sm:py-28 bg-white border-y border-forest/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pl-20 xl:pl-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-forest leading-tight">
              Life at {hostel.name}
            </h2>
            <p className="text-charcoal-400 text-sm sm:text-base mt-3 max-w-2xl mx-auto leading-relaxed">
              Explore our rooms, rooftop views, cafe spaces, and community areas. Click any image to view in full resolution.
            </p>
          </div>

          <LightboxGallery items={hostel.gallery} hostelName={hostel.name} />
        </div>
      </section>

      {/* G. Location & Neighborhood */}
      <section id="location" className="py-20 sm:py-28 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pl-20 xl:pl-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Address & Nearby Attractions */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold text-forest leading-tight">
                  Our Neighborhood
                </h2>
                <p className="text-charcoal-400 text-xs sm:text-sm mt-2 leading-relaxed">
                  {hostel.address}
                </p>
              </div>

              {/* Action Buttons: Get Directions */}
              <div className="flex flex-wrap gap-3">
                <a
                  href={hostel.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-forest hover:bg-forest-600 text-ivory text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-xl transition-all shadow-soft active:scale-95"
                >
                  <Navigation className="w-4 h-4 text-terracotta" />
                  <span>Get Google Maps Directions</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                </a>

                <a
                  href={buildWhatsAppUrl(hostel.whatsappNumber, `Hi ${hostel.name}! What is the best way to reach your property from the bus stand / airport?`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white hover:bg-ivory text-charcoal border border-forest/15 text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-[#128C7E]" />
                  <span>Ask for Route Guidance</span>
                </a>
              </div>

              {/* Nearby Landmarks List */}
              <div className="space-y-3 pt-3">
                <h4 className="font-heading text-lg font-bold text-forest">
                  Nearby Landmarks & Attractions
                </h4>
                <div className="space-y-2.5">
                  {hostel.nearbyAttractions.map((spot, idx) => (
                    <div 
                      key={idx} 
                      className="p-3.5 rounded-xl bg-white border border-forest/10 flex items-start justify-between gap-4 shadow-xs"
                    >
                      <div>
                        <p className="text-xs sm:text-sm font-bold text-forest">
                          {spot.name}
                        </p>
                        {spot.description && (
                          <p className="text-[11px] text-charcoal-400 mt-0.5">
                            {spot.description}
                          </p>
                        )}
                      </div>
                      <span className="text-xs font-semibold text-terracotta-700 bg-terracotta/10 px-2.5 py-1 rounded-md shrink-0">
                        {spot.distance}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Stylized Google Maps Card */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-forest/15 shadow-elevated">
              <div className="aspect-[16/10] sm:aspect-[16/9] w-full rounded-2xl overflow-hidden relative border border-forest/10 bg-forest-50 flex items-center justify-center">
                {/* Simulated Stylized Map Visual */}
                <div className="absolute inset-0 bg-[radial-gradient(#183D32_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />
                
                <div className="relative z-10 text-center p-6 max-w-sm">
                  <div className="w-14 h-14 rounded-2xl bg-forest text-terracotta flex items-center justify-center mx-auto mb-3 shadow-soft animate-bounce [animation-duration:3s]">
                    <MapPin className="w-7 h-7" />
                  </div>
                  <h4 className="font-heading text-xl font-bold text-forest">
                    {hostel.name}
                  </h4>
                  <p className="text-xs text-charcoal-400 mt-1">
                    {hostel.address}
                  </p>
                  <a
                    href={hostel.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 bg-forest hover:bg-forest-600 text-ivory text-xs font-semibold px-4 py-2 rounded-xl transition-all shadow-sm"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5 text-terracotta" />
                  </a>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between text-xs text-charcoal-400 gap-2 px-1">
                <span className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#128C7E]" />
                  <span>Free luggage storage prior to check-in</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#128C7E]" />
                  <span>Scooter & taxi assistance at desk</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* H. WhatsApp Direct Contact Section */}
      <section className="py-20 sm:py-24 bg-forest text-ivory relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 lg:pl-20 xl:pl-8 text-center relative z-10 space-y-6">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
            Have Questions About Your Stay at {hostel.name}?
          </h2>

          <p className="text-sage-100 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Our front desk team is online to answer questions regarding dorm availability, mountain views, Wi-Fi speed, parking, and trekking advice.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm sm:text-base px-8 py-4 rounded-xl transition-all shadow-luxury active:scale-95"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Chat Directly on WhatsApp</span>
            </a>

            <a
              href={`tel:${hostel.phone}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-forest-600 hover:bg-forest-500 text-white font-semibold text-sm sm:text-base px-6 py-4 rounded-xl transition-all border border-forest-400/30"
            >
              <Phone className="w-4 h-4 text-terracotta" />
              <span>Call Reception: {hostel.phone}</span>
            </a>
          </div>

          <p className="text-xs text-sage-300">
            Official WhatsApp Click-to-Chat • No booking commissions • Direct confirmation
          </p>
        </div>
      </section>

      {/* Property Footer */}
      <footer className="bg-forest-900 text-ivory py-12 border-t border-forest-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-sage-300">
            <div className="flex items-center gap-3">
              <span className="font-heading text-lg font-bold text-white">
                {hostel.name}
              </span>
              <span>•</span>
              <span>{hostel.location}</span>
            </div>

            <div className="flex items-center gap-4">
              <Link to="/#explore-hostels" className="hover:text-terracotta transition-colors flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Stayscape Showcase</span>
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

