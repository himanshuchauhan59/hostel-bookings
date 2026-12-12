import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, MessageCircle } from 'lucide-react';
import { Hostel } from '../../types/hostel';
import { DynamicIcon } from '../DynamicIcon';
import { getGeneralHostelEnquiryUrl } from '../../utils/whatsapp';

interface HostelCardProps {
  hostel: Hostel;
}

export const HostelCard: React.FC<HostelCardProps> = ({ hostel }) => {
  const whatsAppUrl = getGeneralHostelEnquiryUrl(
    hostel.whatsappNumber,
    hostel.name,
    hostel.location
  );

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-forest/10 shadow-soft hover:shadow-card-hover transition-all duration-300 flex flex-col h-full group">
      {/* Cover Image */}
      <Link
        to={`/hostels/${hostel.slug}`}
        className="relative block aspect-[16/10] overflow-hidden bg-forest/5"
      >
        <img
          src={hostel.coverImage}
          alt={hostel.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

        {/* Bottom Location Overlay */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
          <div className="flex items-center gap-1.5 font-medium truncate">
            <MapPin className="w-3.5 h-3.5 text-terracotta shrink-0" />
            <span className="truncate">{hostel.location}</span>
          </div>
          <span className="text-sage-200 text-xs font-semibold">
            {hostel.category}
          </span>
        </div>
      </Link>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Hostel Title */}
          <Link to={`/hostels/${hostel.slug}`} className="block">
            <h3 className="font-heading text-lg sm:text-xl font-bold text-forest hover:text-terracotta transition-colors leading-snug">
              {hostel.name}
            </h3>
          </Link>

          {/* Short Tagline */}
          <p className="text-charcoal-400 text-xs sm:text-sm line-clamp-2 mt-1.5 leading-relaxed">
            {hostel.shortDescription}
          </p>

          {/* Key Amenities */}
          <div className="flex flex-wrap items-center gap-1.5 mt-3 pt-3 border-t border-forest/5">
            {hostel.amenities.slice(0, 3).map((amenity) => (
              <span
                key={amenity.id}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-forest-700 bg-forest-50 px-2 py-0.5 rounded-md"
              >
                <DynamicIcon name={amenity.iconName} className="w-3 h-3 text-terracotta shrink-0" />
                <span className="truncate max-w-[110px]">{amenity.label}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Price & Action Footer */}
        <div className="mt-4 pt-3.5 border-t border-forest/10">
          <div className="flex items-baseline justify-between mb-3">
            <div>
              <span className="text-[11px] text-charcoal-400 block">Starting from</span>
              <div className="flex items-baseline gap-1">
                <span className="font-heading text-lg font-bold text-forest">
                  {hostel.currency}{hostel.startingPrice.toLocaleString()}
                </span>
                <span className="text-xs text-charcoal-400">/ night</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Link
              to={`/hostels/${hostel.slug}`}
              className="inline-flex items-center justify-center gap-1 bg-forest hover:bg-forest-600 text-ivory text-xs font-semibold px-3 py-2 rounded-xl transition-all shadow-xs"
            >
              <span>View Site</span>
              <ArrowRight className="w-3.5 h-3.5 text-terracotta" />
            </Link>

            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp for ${hostel.name}`}
              className="inline-flex items-center justify-center gap-1 bg-[#25D366]/15 hover:bg-[#25D366] text-[#128C7E] hover:text-white border border-[#25D366]/30 text-xs font-semibold px-3 py-2 rounded-xl transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
