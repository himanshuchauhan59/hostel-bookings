import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowLeft, ArrowUpRight, MessageCircle, X } from 'lucide-react';
import { getAgencyEnquiryUrl } from '../../utils/whatsapp';

interface AgencyFloatingBarProps {
  hostelName: string;
  onOpenAgencyContact?: () => void;
}

export const AgencyFloatingBar: React.FC<AgencyFloatingBarProps> = ({
  hostelName,
  onOpenAgencyContact,
}) => {
  const [isDismissed, setIsDismissed] = useState(false);

  const agencyWhatsAppUrl = getAgencyEnquiryUrl(
    undefined,
    hostelName
  );

  return (
    <>
      {/* Top Demo Notification Strip */}
      <div className="bg-forest text-ivory text-xs sm:text-sm py-2 px-4 sticky top-0 z-50 shadow-soft border-b border-forest-600/50">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-terracotta shrink-0" />
            <span className="text-ivory-300 hidden sm:inline">
              Official guest website experience for <strong className="text-white">{hostelName}</strong>.
            </span>
            <span className="text-ivory-300 sm:hidden">
              <strong className="text-white">{hostelName}</strong> Guest Website
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/#explore-hostels"
              className="inline-flex items-center gap-1 text-sage-200 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All 8 Demos</span>
            </Link>
            <span className="text-forest-400">|</span>
            <a
              href={agencyWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-terracotta hover:bg-terracotta-500 text-forest-900 font-semibold px-3 py-1 rounded-lg text-xs transition-all shadow-sm active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Get A Website Like This</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Floating Bottom Agency Badge */}
      {!isDismissed && (
        <aside 
          aria-label="Agency showcase banner"
          className="fixed bottom-5 right-5 z-40 max-w-sm bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-elevated border border-forest/15 animate-in fade-in slide-in-from-bottom-5 duration-300"
        >
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-forest flex items-center justify-center text-terracotta shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="flex-1 pr-4">
              <p className="text-xs font-bold text-forest">
                Do you own or manage a hostel?
              </p>
              <p className="text-[11px] text-charcoal-400 mt-0.5 leading-relaxed">
                We craft custom websites like this with direct WhatsApp bookings to save you 18-25% in OTA commissions.
              </p>
              <div className="flex items-center gap-2 mt-2">
                <a
                  href={agencyWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#128C7E] bg-[#25D366]/15 hover:bg-[#25D366]/25 px-2.5 py-1 rounded-lg transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <Link
                  to="/"
                  className="text-[11px] text-forest underline hover:text-terracotta transition-colors"
                >
                  View Agency Site
                </Link>
              </div>
            </div>
            <button
              onClick={() => setIsDismissed(true)}
              aria-label="Dismiss agency tip"
              className="text-charcoal-300 hover:text-charcoal p-1 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </aside>
      )}
    </>
  );
};

