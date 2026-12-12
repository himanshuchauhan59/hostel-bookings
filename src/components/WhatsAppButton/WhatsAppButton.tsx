import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

interface WhatsAppButtonProps {
  phoneNumber: string;
  message: string;
  label?: string;
  variant?: 'primary' | 'forest' | 'terracotta' | 'outline' | 'minimal';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  className?: string;
  iconOnly?: boolean;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  phoneNumber,
  message,
  label = 'Enquire on WhatsApp',
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  iconOnly = false,
}) => {
  const url = buildWhatsAppUrl(phoneNumber, message);

  // Variant styling
  const variantStyles = {
    primary: 'bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-soft hover:shadow-elevated',
    forest: 'bg-forest text-ivory hover:bg-forest-600 shadow-soft hover:shadow-elevated',
    terracotta: 'bg-terracotta hover:bg-terracotta-500 text-white shadow-soft hover:shadow-elevated',
    outline: 'border border-[#25D366]/40 text-[#128C7E] hover:bg-[#25D366]/10 bg-white/80',
    minimal: 'text-[#128C7E] hover:text-[#0b6359] hover:bg-[#25D366]/10 p-2',
  };

  // Size styling
  const sizeStyles = {
    sm: 'text-xs px-3 py-1.5 gap-1.5 rounded-lg',
    md: 'text-sm px-4 py-2.5 gap-2 rounded-xl',
    lg: 'text-base px-6 py-3.5 gap-2.5 rounded-xl font-medium',
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`inline-flex items-center justify-center font-medium transition-all duration-200 active:scale-95 group ${variantStyles[variant]} ${sizeStyles[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      <MessageCircle className="w-4 h-4 shrink-0 transition-transform group-hover:scale-110" />
      {!iconOnly && <span>{label}</span>}
    </a>
  );
};

