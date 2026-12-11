import React from 'react';
import { MessageCircle } from 'lucide-react';
import { COMPANY_CONFIG } from '../data/catalog';

export const WhatsAppButton: React.FC = () => {
  const number = COMPANY_CONFIG.whatsappNumber.replace(/\D/g, '');
  if (!number) return null;

  return (
    <a
      href={`https://wa.me/${number}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#0B1F3A] text-white shadow-lg hover:bg-[#081529] transition-colors duration-200"
    >
      <MessageCircle className="w-4 h-4" />
      <span className="text-xs font-semibold tracking-wide hidden sm:inline">
        WhatsApp
      </span>
    </a>
  );
};
