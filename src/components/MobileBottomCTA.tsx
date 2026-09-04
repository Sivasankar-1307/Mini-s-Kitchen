'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MessageCircle, Phone, Send } from 'lucide-react';
import { CONTACT_INFO } from '@/data/services';

export const MobileBottomCTA: React.FC = () => {
  const pathname = usePathname();

  if (pathname?.startsWith('/admin')) {
    return null;
  }
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 p-2.5 bg-white/95 backdrop-blur-md border-t border-[#EAE1D3] shadow-[0_-4px_20px_rgba(59,28,71,0.1)]">
      <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
        {/* 1. WhatsApp Button */}
        <a
          href={CONTACT_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-lg bg-[#25D366] text-white hover:bg-[#20bd5a] active:scale-95 transition-all shadow-xs"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-5 h-5 mb-0.5" />
          <span className="text-[11px] font-bold tracking-tight">WhatsApp</span>
        </a>

        {/* 2. Call Now Button */}
        <a
          href={`tel:${CONTACT_INFO.phoneClean}`}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-lg bg-[#3B1C47] text-white hover:bg-[#2D1236] active:scale-95 transition-all shadow-xs"
          aria-label="Call Mini's Kitchen"
        >
          <Phone className="w-5 h-5 mb-0.5 text-[#E85D04]" />
          <span className="text-[11px] font-bold tracking-tight">Call Now</span>
        </a>

        {/* 3. Enquiry Button */}
        <Link
          href="/contact"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-lg bg-[#E85D04] text-white hover:bg-[#D05000] active:scale-95 transition-all shadow-xs"
          aria-label="Make an Enquiry"
        >
          <Send className="w-5 h-5 mb-0.5" />
          <span className="text-[11px] font-bold tracking-tight">Enquiry</span>
        </Link>
      </div>
    </div>
  );
};
