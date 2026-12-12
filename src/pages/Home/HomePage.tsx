import React, { useState } from 'react';
import { 
  ArrowRight, 
  MessageCircle, 
  CheckCircle2, 
  XCircle,
  Star
} from 'lucide-react';
import { Hero } from '../../components/Hero/Hero';
import { HostelCard } from '../../components/HostelCard/HostelCard';
import { ServiceCard } from '../../components/ServiceCard/ServiceCard';
import { RoiCommissionCalculator } from '../../components/Calculator/RoiCommissionCalculator';
import { HOSTELS_DATA, AGENCY_SERVICES, HOW_IT_WORKS_STEPS, AGENCY_STATS } from '../../data/hostels';
import { getAgencyEnquiryUrl } from '../../utils/whatsapp';

interface HomePageProps {
  onOpenContact: () => void;
}

const FILTER_OPTIONS = [
  'All',
  'Mountain & Riverside',
  'Beach & Coastal',
  'Heritage & Culture',
  'Yoga & River Retreat',
  'Urban & Workation',
];

const TESTIMONIALS = [
  {
    quote: "Our direct WhatsApp bookings tripled in the first month. Guests love exploring the rooms and cafe before chatting with us.",
    name: "Rahul Kapoor",
    role: "Owner, WanderNest Manali",
    stars: 5,
  },
  {
    quote: "We stopped leaking over ₹1.8L monthly to OTAs. The website was live in 8 days and paid for itself almost immediately.",
    name: "Priya Nair",
    role: "Founder, Nomad House Rishikesh",
    stars: 5,
  },
  {
    quote: "Backpackers want to feel the hostel vibe before booking. Stayscape gave us a website that truly represents our property.",
    name: "Siddharth Rao",
    role: "Host, Coastal Tribe Goa",
    stars: 5,
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onOpenContact }) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const agencyWhatsAppUrl = getAgencyEnquiryUrl();

  const filteredHostels = selectedFilter === 'All'
    ? HOSTELS_DATA
    : HOSTELS_DATA.filter(h => h.category === selectedFilter);

  return (
    <div className="min-h-screen">
      {/* 1. Hero Section - Full Width Carousel */}
      <Hero onOpenContact={onOpenContact} />

      {/* 2. Key Metrics Bar */}
      <section className="py-12 bg-white border-y border-forest/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pl-20 xl:pl-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-center sm:text-left">
            {AGENCY_STATS.map((stat, idx) => (
              <div key={idx} className="space-y-1">
                <span className="font-heading text-3xl sm:text-4xl font-extrabold text-forest tracking-tight">
                  {stat.value}
                </span>
                <p className="text-xs sm:text-sm font-bold text-terracotta uppercase tracking-wide">
                  {stat.label}
                </p>
                <p className="text-xs text-charcoal-400">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Hostel Demos Grid */}
      <section id="explore-hostels" className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pl-20 xl:pl-8">
          {/* Section Header */}
          <div className="mb-10">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-forest leading-tight">
              Explore Our Hostel Experiences
            </h2>
            <p className="text-charcoal-400 text-sm sm:text-base mt-2 max-w-xl">
              Click any hostel below to test-drive its dedicated live website experience.
            </p>
          </div>

          {/* Filter Tabs without count badges */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
            {FILTER_OPTIONS.map((filter) => {
              const isActive = selectedFilter === filter;

              return (
                <button
                  key={filter}
                  onClick={() => setSelectedFilter(filter)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 shrink-0 ${
                    isActive
                      ? 'bg-forest text-ivory shadow-soft'
                      : 'bg-white text-charcoal-600 hover:bg-forest/5 border border-forest/10'
                  }`}
                >
                  <span>{filter}</span>
                </button>
              );
            })}
          </div>

          {/* Clean 3-Column Responsive Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredHostels.map((hostel) => (
              <HostelCard key={hostel.id} hostel={hostel} />
            ))}
          </div>

          {/* Custom Concept Banner */}
          <div className="mt-12 bg-white rounded-2xl p-6 sm:p-8 border border-forest/10 shadow-soft flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
            <div>
              <h3 className="font-heading text-lg sm:text-xl font-bold text-forest">
                Have a unique destination or property concept?
              </h3>
              <p className="text-xs sm:text-sm text-charcoal-400 mt-1 max-w-xl">
                Surf camp in Varkala, tea estate in Munnar, or heritage fort in Jaisalmer — we craft custom designs around your property.
              </p>
            </div>
            <button
              onClick={onOpenContact}
              className="btn-primary text-xs sm:text-sm shrink-0"
            >
              <span>Request Free Concept</span>
              <ArrowRight className="w-4 h-4 text-terracotta" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. ROI & Commission Calculator */}
      <RoiCommissionCalculator onOpenContact={onOpenContact} />

      {/* 5. Services Section */}
      <section id="services" className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pl-20 xl:pl-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-forest leading-tight">
              Everything Your Hostel Needs to Grow Online
            </h2>
            <p className="text-charcoal-400 text-sm sm:text-base mt-2.5 leading-relaxed">
              Every feature is built around how backpackers search, inspect dorms, view experiences, and reach out on WhatsApp.
            </p>
          </div>

          {/* Balanced 4-Column Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {AGENCY_SERVICES.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why Choose Us (Split Layout) */}
      <section id="why-choose-us" className="py-20 sm:py-28 bg-forest text-ivory relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pl-20 xl:pl-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left Column: Visual */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-forest-400/30 shadow-elevated">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80"
                  alt="Hostel travellers in common lounge"
                  className="w-full h-[380px] sm:h-[440px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900/90 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <h4 className="font-heading text-lg font-bold text-white">
                    Travellers Love Chatting Before Arrival
                  </h4>
                  <p className="text-xs text-sage-200 mt-1 leading-relaxed">
                    A pre-filled WhatsApp link gives guests instant confirmation on dorm vibes, Wi-Fi speed, and local advice.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Comparative Analysis */}
            <div className="lg:col-span-7">
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white leading-tight mb-4">
                Designed Around How Travellers Discover Stays.
              </h2>

              <p className="text-sage-100 text-sm leading-relaxed mb-6">
                On OTAs, your hostel is just one of 200 generic listings in a grid, losing 18% to 25% of every rupee. With your own website, you tell your authentic story and keep 100% of your earnings.
              </p>

              {/* Comparison Table */}
              <div className="bg-forest-700/60 rounded-xl p-4 sm:p-5 border border-forest-500/30 space-y-3">
                <div className="grid grid-cols-2 pb-2.5 border-b border-forest-500/30 text-xs font-bold uppercase tracking-wider">
                  <span className="text-red-300 flex items-center gap-1.5">
                    <XCircle className="w-3.5 h-3.5 text-red-400" />
                    OTA Listings
                  </span>
                  <span className="text-[#25D366] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#25D366]" />
                    Your Stayscape Website
                  </span>
                </div>

                <div className="grid grid-cols-2 text-xs py-1.5 border-b border-forest-600/40">
                  <span className="text-sage-200 pr-2">18% – 25% commission cut</span>
                  <span className="text-white font-semibold pl-2">0% commission — Keep 100%</span>
                </div>

                <div className="grid grid-cols-2 text-xs py-1.5 border-b border-forest-600/40">
                  <span className="text-sage-200 pr-2">Impersonal cancellation rules</span>
                  <span className="text-white font-semibold pl-2">Personal WhatsApp relationship</span>
                </div>

                <div className="grid grid-cols-2 text-xs py-1.5 border-b border-forest-600/40">
                  <span className="text-sage-200 pr-2">Generic template next to rivals</span>
                  <span className="text-white font-semibold pl-2">Bespoke branding & vibe showcase</span>
                </div>

                <div className="grid grid-cols-2 text-xs py-1.5">
                  <span className="text-sage-200 pr-2">No upselling for cafe or treks</span>
                  <span className="text-white font-semibold pl-2">Promote treks, food & events</span>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  onClick={onOpenContact}
                  className="btn-secondary text-xs sm:text-sm"
                >
                  <span>Build My Hostel Website</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={agencyWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm text-sage-200 hover:text-white underline underline-offset-4"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>Ask a question on WhatsApp</span>
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 7. How It Works (4-Step Grid) */}
      <section id="how-it-works" className="py-20 sm:py-28 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pl-20 xl:pl-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-forest leading-tight">
              From Concept to Direct Bookings in 10 Days
            </h2>
            <p className="text-charcoal-400 text-sm sm:text-base mt-2.5 leading-relaxed">
              We handle the creative direction, photography curation, UI/UX design, mobile responsiveness, and WhatsApp flow.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS_STEPS.map((stepItem, idx) => (
              <div 
                key={stepItem.step} 
                className="bg-white rounded-2xl p-6 border border-forest/10 shadow-soft flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-heading text-3xl font-extrabold text-terracotta/40">
                      {stepItem.step}
                    </span>
                  </div>

                  <h3 className="font-heading text-base sm:text-lg font-bold text-forest mb-2">
                    {stepItem.title}
                  </h3>

                  <p className="text-charcoal-400 text-xs sm:text-sm leading-relaxed">
                    {stepItem.description}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-forest/5 flex items-center gap-1.5 text-xs font-semibold text-sage-600">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#128C7E]" />
                  <span>Step {idx + 1} of 4</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Client Testimonials (Clean 3-Card Grid) */}
      <section className="py-20 sm:py-28 bg-white border-t border-forest/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pl-20 xl:pl-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-forest leading-tight">
              Hostel Owners Who Escaped High Commissions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, idx) => (
              <div
                key={idx}
                className="bg-ivory rounded-2xl p-6 border border-forest/10 shadow-soft flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(t.stars)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-terracotta text-terracotta" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed italic">
                    "{t.quote}"
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-forest/10">
                  <p className="font-heading text-sm font-bold text-forest">{t.name}</p>
                  <p className="text-xs text-charcoal-400 mt-0.5">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Final Call to Action */}
      <section id="contact" className="py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 lg:pl-20 xl:pl-8">
          <div className="rounded-3xl bg-forest p-8 sm:p-12 text-center text-ivory shadow-luxury border border-forest-600">
            <div className="max-w-2xl mx-auto space-y-5">
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white leading-tight">
                Ready to Give Your Hostel Its Own Digital Identity?
              </h2>

              <p className="text-sage-100 text-sm leading-relaxed max-w-lg mx-auto">
                Let's build a website that showcases your property, highlights your community vibe, and makes direct WhatsApp bookings effortless.
              </p>

              <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <button
                  onClick={onOpenContact}
                  className="btn-secondary w-full sm:w-auto text-xs sm:text-sm"
                >
                  <span>Build Your Hostel Website</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={agencyWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-all shadow-sm"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
