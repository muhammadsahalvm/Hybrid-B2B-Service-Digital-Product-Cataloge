import React from 'react';
import { MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';

export const WhatsAppButton: React.FC = () => {
  return (
    <a
      href={COMPANY_INFO.contact.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp (Demo: ${COMPANY_INFO.contact.whatsapp})`}
      title={`WhatsApp Enquiry (Demo: ${COMPANY_INFO.contact.whatsapp})`}
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 px-4 py-3 bg-[#14171C] text-white border border-white/15 shadow-lg hover:bg-[#F95715] transition-all duration-200 chamfer-br-sm group"
    >
      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#25D366] text-white">
        <MessageCircle className="w-3.5 h-3.5" />
      </span>
      <span className="text-xs font-semibold tracking-wide hidden sm:inline">
        WhatsApp (Demo)
      </span>
    </a>
  );
};
