import React from 'react';
import { Users, Bed, Check, MessageCircle, Sparkles } from 'lucide-react';
import { Room } from '../../types/hostel';
import { getRoomEnquiryUrl } from '../../utils/whatsapp';

interface RoomCardProps {
  room: Room;
  hostelName: string;
  whatsappNumber: string;
  currency?: string;
}

export const RoomCard: React.FC<RoomCardProps> = ({
  room,
  hostelName,
  whatsappNumber,
  currency = '₹',
}) => {
  const whatsappUrl = getRoomEnquiryUrl(
    whatsappNumber,
    hostelName,
    room.name,
    room.pricePerNight,
    currency
  );

  return (
    <div className="bg-white rounded-luxury overflow-hidden border border-forest/10 shadow-soft hover:shadow-elevated transition-all duration-300 flex flex-col group">
      {/* Room Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-forest/5">
        <img
          src={room.image}
          alt={room.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        {/* Specs Overlay */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center gap-4 text-white text-xs font-medium drop-shadow-sm">
          <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-lg">
            <Users className="w-3.5 h-3.5 text-terracotta" />
            <span>{room.capacity}</span>
          </div>
          <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-lg truncate">
            <Bed className="w-3.5 h-3.5 text-terracotta" />
            <span className="truncate">{room.beds}</span>
          </div>
        </div>
      </div>

      {/* Details Body */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <h4 className="font-heading text-xl font-bold text-forest group-hover:text-terracotta transition-colors">
            {room.name}
          </h4>

          <p className="text-xs sm:text-sm text-charcoal-400 mt-2 leading-relaxed">
            {room.description}
          </p>

          {/* Inclusions checklist */}
          <div className="mt-4 pt-4 border-t border-forest/5 space-y-1.5">
            <p className="text-[11px] uppercase tracking-wider font-bold text-sage-600 mb-2">
              Room Features:
            </p>
            {room.amenities.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-charcoal-500">
                <Check className="w-3.5 h-3.5 text-[#128C7E] shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing and WhatsApp Enquiry CTA */}
        <div className="mt-6 pt-5 border-t border-forest/10 flex items-center justify-between gap-4">
          <div>
            <span className="text-[11px] text-charcoal-400 block font-normal">Direct Rate</span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl sm:text-2xl font-bold text-forest font-heading">
                {currency}{room.pricePerNight.toLocaleString()}
              </span>
              <span className="text-xs text-charcoal-400 font-medium">/ night</span>
            </div>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl transition-all shadow-soft hover:shadow-elevated active:scale-95 shrink-0"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>Enquire on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
};

