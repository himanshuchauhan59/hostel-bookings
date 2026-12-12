import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, MessageCircle, Mail, Phone, MapPin, ArrowUp } from 'lucide-react';
import { AGENCY_WHATSAPP_NUMBER, getAgencyEnquiryUrl } from '../../utils/whatsapp';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const agencyWhatsAppUrl = getAgencyEnquiryUrl();

  return (
    <footer className="bg-forest text-ivory pt-16 pb-12 border-t border-forest-600/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pl-20 xl:pl-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-forest-600/60">
          
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-3.5">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 group"
              onClick={scrollToTop}
            >
              <div className="w-9 h-9 rounded-xl bg-forest-600 border border-forest-400/30 flex items-center justify-center text-ivory shadow-xs group-hover:bg-forest-500 transition-colors">
                <Compass className="w-5 h-5 text-terracotta" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-heading text-xl font-extrabold tracking-tight text-white leading-none">
                  Stayscape
                </span>
                <span className="text-[9px] uppercase tracking-widest font-semibold text-sage-300 mt-0.5">
                  Hostel Web Studio
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-sage-100 leading-relaxed max-w-sm">
              We design bespoke, high-converting websites for independent hostels and boutique accommodation businesses. Helping you break free from 18-25% OTA commissions with direct WhatsApp bookings.
            </p>

            <div className="pt-2">
              <a
                href={agencyWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-semibold px-4 py-2 rounded-xl transition-all shadow-sm"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-heading text-sm font-bold text-white tracking-wide uppercase">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-sage-200">
              <li>
                <Link to="/" onClick={scrollToTop} className="hover:text-terracotta transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <a href="#explore-hostels" className="hover:text-terracotta transition-colors">
                  Explore 8 Demos
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-terracotta transition-colors">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#calculator" className="hover:text-terracotta transition-colors">
                  ROI Calculator
                </a>
              </li>
              <li>
                <a href="#why-choose-us" className="hover:text-terracotta transition-colors">
                  Why Choose Us
                </a>
              </li>
            </ul>
          </div>

          {/* Featured Properties */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-heading text-sm font-bold text-white tracking-wide uppercase">
              Demo Websites
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-sage-200">
              <li>
                <Link to="/hostels/wandernest" className="hover:text-terracotta transition-colors flex items-center justify-between">
                  <span>WanderNest – Manali</span>
                  <span className="text-[10px] bg-forest-600 px-1.5 py-0.5 rounded text-sage-300">Mountain</span>
                </Link>
              </li>
              <li>
                <Link to="/hostels/nomad-house" className="hover:text-terracotta transition-colors flex items-center justify-between">
                  <span>Nomad House – Rishikesh</span>
                  <span className="text-[10px] bg-forest-600 px-1.5 py-0.5 rounded text-sage-300">Yoga</span>
                </Link>
              </li>
              <li>
                <Link to="/hostels/the-urban-backpacker" className="hover:text-terracotta transition-colors flex items-center justify-between">
                  <span>The Urban Backpacker – Jaipur</span>
                  <span className="text-[10px] bg-forest-600 px-1.5 py-0.5 rounded text-sage-300">Heritage</span>
                </Link>
              </li>
              <li>
                <Link to="/hostels/coastal-tribe" className="hover:text-terracotta transition-colors flex items-center justify-between">
                  <span>Coastal Tribe – Goa</span>
                  <span className="text-[10px] bg-forest-600 px-1.5 py-0.5 rounded text-sage-300">Beach</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Studio Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-heading text-sm font-bold text-white tracking-wide uppercase">
              Studio Contact
            </h4>
            <div className="space-y-2 text-xs sm:text-sm text-sage-100">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-terracotta shrink-0" />
                <span>hello@stayscapestudio.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-terracotta shrink-0" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-terracotta shrink-0" />
                <span>New Delhi & Remote Worldwide</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-sage-300">
          <p>
            © {new Date().getFullYear()} Stayscape Studio. Crafted for independent hostels and boutique stays.
          </p>
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-sage-200 hover:text-white transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
