import React from 'react';
import {
  Layout,
  BedDouble,
  MessageCircle,
  Smartphone,
  Search,
  Camera,
  Compass,
  ShieldCheck,
  ArrowRight
} from 'lucide-react';

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  tag?: string;
  features?: string[];
}

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
}

const iconMap: Record<string, React.ElementType> = {
  Layout,
  BedDouble,
  MessageCircle,
  Smartphone,
  Search,
  Camera,
  Compass,
  ShieldCheck,
};

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, index }) => {
  const IconComponent = iconMap[service.icon] || Layout;

  return (
    <div className="bg-white rounded-2xl p-6 border border-forest/10 shadow-soft hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between h-full group">
      <div>
        {/* Top: Icon */}
        <div className="mb-5">
          <div className="w-11 h-11 rounded-xl bg-forest-50 text-forest flex items-center justify-center group-hover:bg-forest group-hover:text-ivory transition-colors">
            <IconComponent className="w-5 h-5 transition-transform group-hover:scale-105" />
          </div>
        </div>

        {/* Title */}
        <h3 className="font-heading text-lg font-bold text-forest mb-2 group-hover:text-terracotta transition-colors">
          {service.title}
        </h3>

        {/* Description */}
        <p className="text-charcoal-400 text-xs sm:text-sm leading-relaxed">
          {service.description}
        </p>
      </div>

      {/* Bottom: subtle benefit */}
      <div className="mt-6 pt-3.5 border-t border-forest/5 flex items-center justify-between text-xs font-medium text-sage-600">
        <span>Included in all packages</span>
        <ArrowRight className="w-3.5 h-3.5 text-terracotta opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-0.5" />
      </div>
    </div>
  );
};
