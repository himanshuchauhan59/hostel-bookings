import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Home, 
  BedDouble, 
  Sparkles, 
  Calculator, 
  ShieldCheck, 
  SlidersHorizontal,
  Compass, 
  MessageCircle, 
  ArrowRight, 
  Menu, 
  X 
} from 'lucide-react';
import { WhatsAppButton } from '../WhatsAppButton/WhatsAppButton';
import { AGENCY_WHATSAPP_NUMBER } from '../../utils/whatsapp';

interface NavbarProps {
  onOpenContact?: () => void;
}

const NAV_LINKS = [
  { label: 'Home', id: null, action: 'home', icon: Home },
  { label: 'Hostels', id: 'explore-hostels', icon: BedDouble },
  { label: 'Services', id: 'services', icon: Sparkles },
  { label: 'ROI Calculator', id: 'calculator', icon: Calculator },
  { label: 'Why Us', id: 'why-choose-us', icon: ShieldCheck },
  { label: 'Process', id: 'how-it-works', icon: SlidersHorizontal },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState<string | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const scrollPos = window.scrollY;
      if (scrollPos < 200) {
        setActiveLink(null);
        return;
      }

      const sections = ['explore-hostels', 'services', 'calculator', 'why-choose-us', 'how-it-works'];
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
      if (current) {
        setActiveLink(current);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHome = location.pathname === '/';

  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (!isHome) {
      navigate(`/#${sectionId}`);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleHome = () => {
    setMobileMenuOpen(false);
    if (isHome) window.scrollTo({ top: 0, behavior: 'smooth' });
    else navigate('/');
  };

  return (
    <>
      {/* Top Header Bar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'glass-nav shadow-soft border-b border-forest/10 py-3'
            : 'bg-gradient-to-b from-black/60 to-transparent py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Brand Logo */}
            <Link
              to="/"
              className="flex items-center gap-2.5 group shrink-0"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <div className="w-9 h-9 rounded-xl bg-forest border border-white/20 flex items-center justify-center text-ivory shadow-xs group-hover:bg-forest-600 transition-colors">
                <Compass className="w-5 h-5 text-terracotta" />
              </div>
              <div className="flex flex-col leading-none">
                <span className={`font-heading text-xl font-extrabold tracking-tight leading-none transition-colors ${
                  isScrolled ? 'text-forest' : 'text-white'
                }`}>
                  Stayscape
                </span>
                <span className={`text-[9px] uppercase tracking-widest font-semibold mt-0.5 transition-colors ${
                  isScrolled ? 'text-sage-600' : 'text-sage-300'
                }`}>
                  Hostel Studio
                </span>
              </div>
            </Link>

            {/* Actions & Mobile Menu Toggle */}
            <div className="flex items-center gap-3">
              <a
                href={`https://wa.me/${AGENCY_WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`hidden sm:flex items-center gap-1.5 text-xs font-semibold px-2.5 py-2 transition-colors ${
                  isScrolled ? 'text-[#128C7E] hover:text-[#075E54]' : 'text-white hover:text-sage-200'
                }`}
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>WhatsApp</span>
              </a>

              <button
                onClick={onOpenContact ?? (() => scrollToSection('contact'))}
                className="btn-primary text-xs font-semibold py-2 px-4 rounded-xl shadow-xs"
              >
                <span>Get Website</span>
                <ArrowRight className="w-3.5 h-3.5 text-terracotta" />
              </button>

              {/* Mobile Menu Toggle Button */}
              <div className="flex lg:hidden items-center ml-1">
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  aria-label="Toggle menu"
                  className={`p-2 rounded-xl border transition-all ${
                    isScrolled
                      ? 'bg-white border-forest/10 text-forest'
                      : 'bg-black/40 border-white/20 text-white'
                  }`}
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden glass-nav border-t border-forest/10 mt-2 px-5 py-4 space-y-1 shadow-elevated">
            {NAV_LINKS.map((link) => {
              const Icon = link.icon;
              const isActive = link.id ? activeLink === link.id : (isHome && !activeLink);
              return (
                <button
                  key={link.label}
                  onClick={() => link.id ? scrollToSection(link.id) : handleHome()}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-normal transition-all ${
                    isActive
                      ? 'bg-forest text-ivory font-medium shadow-xs'
                      : 'text-charcoal-700 hover:text-forest hover:bg-forest/5'
                  }`}
                >
                  <Icon 
                    className={`w-4 h-4 shrink-0 ${isActive ? 'text-terracotta' : 'text-charcoal-400'}`} 
                    strokeWidth={1.6}
                  />
                  <span>{link.label}</span>
                </button>
              );
            })}
            <div className="pt-3 border-t border-forest/10 flex flex-col gap-2">
              <button
                onClick={() => { setMobileMenuOpen(false); if (onOpenContact) onOpenContact(); }}
                className="btn-primary w-full text-xs py-2.5 font-medium"
              >
                Get Your Hostel Website
              </button>
              <WhatsAppButton
                phoneNumber={AGENCY_WHATSAPP_NUMBER}
                message="Hi Stayscape Studio! I'm interested in getting a custom website built for my hostel."
                label="Chat on WhatsApp"
                variant="primary"
                fullWidth
              />
            </div>
          </div>
        )}
      </header>

      {/* Unique Left Vertical Navigation Dock - Icons Only (Desktop) */}
      <aside
        aria-label="Quick Navigation"
        className="fixed left-3 xl:left-4 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-1 p-1 bg-white/90 backdrop-blur-md rounded-xl border border-forest/10 shadow-soft transition-all duration-300"
      >
        <div className="flex flex-col gap-1">
          {NAV_LINKS.map((link) => {
            const Icon = link.icon;
            const isActive = link.id ? activeLink === link.id : (isHome && !activeLink);
            return (
              <button
                key={link.label}
                onClick={() => link.id ? scrollToSection(link.id) : handleHome()}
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

                {/* Sleek Hover Tooltip with Regular Font Weight */}
                <div className="absolute left-full ml-2.5 px-2.5 py-1 bg-forest text-ivory text-xs font-normal rounded-md whitespace-nowrap shadow-soft pointer-events-none opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 z-50">
                  {link.label}
                  <div className="absolute top-1/2 -left-1 -translate-y-1/2 border-4 border-transparent border-r-forest" />
                </div>
              </button>
            );
          })}
        </div>
      </aside>
    </>
  );
};
