import React, { useState } from 'react';
import { X, Send, Sparkles, MessageCircle, CheckCircle2 } from 'lucide-react';
import { AGENCY_WHATSAPP_NUMBER, buildWhatsAppUrl } from '../../utils/whatsapp';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [hostelName, setHostelName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [location, setLocation] = useState('');
  const [bedCount, setBedCount] = useState('20-40 beds');
  const [notes, setNotes] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    
    // Construct pre-filled WhatsApp message
    const message = `Hi Stayscape Studio! My name is ${ownerName || 'Hostel Owner'} and I run ${hostelName || 'a hostel'} located in ${location || 'India'}. We have approx ${bedCount}. Notes: ${notes || 'Interested in getting a custom website built.'}`;
    const url = buildWhatsAppUrl(AGENCY_WHATSAPP_NUMBER, message);
    
    setTimeout(() => {
      window.open(url, '_blank');
      onClose();
      setIsSubmitted(false);
    }, 800);
  };

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-forest/15 shadow-luxury relative animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-charcoal-400 hover:text-charcoal hover:bg-forest/5 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSubmitted ? (
          <div>
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-forest leading-snug">
              Get Your Hostel Website
            </h3>
            <p className="text-charcoal-400 text-xs sm:text-sm mt-1 leading-relaxed">
              Tell us a bit about your property. We'll prepare a tailored design preview and WhatsApp booking architecture for you.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-charcoal-600 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-forest/15 focus:border-forest focus:ring-1 focus:ring-forest outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-charcoal-600 mb-1">
                    Hostel / Property Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={hostelName}
                    onChange={(e) => setHostelName(e.target.value)}
                    placeholder="e.g. Pine Ridge Backpackers"
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-forest/15 focus:border-forest focus:ring-1 focus:ring-forest outline-none transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-charcoal-600 mb-1">
                    City & Location *
                  </label>
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Kasol / Goa / Jodhpur"
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-forest/15 focus:border-forest focus:ring-1 focus:ring-forest outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-charcoal-600 mb-1">
                    Property Size
                  </label>
                  <select
                    value={bedCount}
                    onChange={(e) => setBedCount(e.target.value)}
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-forest/15 focus:border-forest focus:ring-1 focus:ring-forest outline-none bg-white transition-all"
                  >
                    <option value="Under 20 beds">Under 20 beds (Intimate / Villa)</option>
                    <option value="20-40 beds">20 - 40 beds (Standard Hostel)</option>
                    <option value="40-80 beds">40 - 80 beds (Medium Hub)</option>
                    <option value="80+ beds">80+ beds (Large Property)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-charcoal-600 mb-1">
                  Tell us about your property & goals
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. We want to cut our Booking.com commissions, showcase our sunset terrace, and get guests to enquire via WhatsApp directly."
                  className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-forest/15 focus:border-forest focus:ring-1 focus:ring-forest outline-none transition-all resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm py-3.5 rounded-xl transition-all shadow-md active:scale-95"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Request & Chat on WhatsApp</span>
                </button>
                <p className="text-[11px] text-center text-charcoal-400 mt-2">
                  Instant response • We reply within 2 hours • No obligation
                </p>
              </div>
            </form>
          </div>
        ) : (
          <div className="py-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-[#25D366]/20 text-[#128C7E] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="font-heading text-2xl font-bold text-forest">
              Opening WhatsApp...
            </h4>
            <p className="text-xs text-charcoal-400 max-w-xs mx-auto">
              Redirecting you to chat directly with our design team. Let's build something unforgettable!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

