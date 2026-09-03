'use client';

import React from 'react';
import Image from 'next/image';
import { QrCode, ExternalLink, Sparkles } from 'lucide-react';
import { InstagramIcon } from '@/components/InstagramIcon';
import { CONTACT_INFO } from '@/data/services';

export const InstagramSection: React.FC = () => {
  return (
    <section className="py-16 md:py-20 bg-white border-y border-[#EAE1D3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-[#FAF6F0] rounded-3xl p-8 sm:p-12 border-2 border-[#E85D04]/20 shadow-lg relative overflow-hidden">
          
          {/* Subtle Background Pattern Accent */}
          <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-[#E85D04]/5 rounded-full blur-2xl pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Text & Social Details */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E85D04]/10 text-[#E85D04] text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>Stay Connected on Instagram</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#3B1C47] tracking-tight">
                Follow Mini&apos;s Kitchen
              </h2>

              <p className="text-base sm:text-lg text-[#5F4E64] leading-relaxed">
                Scan to discover our latest dishes, party orders and catering updates. Get a behind-the-scenes look into how we prepare authentic Indian recipes across Belgium.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] text-white font-bold text-sm shadow-md hover:shadow-lg hover:opacity-95 transition-all transform hover:-translate-y-0.5"
                >
                  <InstagramIcon className="w-5 h-5" />
                  <span>Visit @minisenterprise</span>
                  <ExternalLink className="w-4 h-4 opacity-80" />
                </a>

                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white text-[#3B1C47] border border-[#EAE1D3] font-semibold text-sm hover:border-[#3B1C47] transition-all shadow-xs"
                >
                  Ask us on WhatsApp
                </a>
              </div>

            </div>

            {/* QR Code Container */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <div className="bg-white p-5 rounded-2xl shadow-md border border-[#EAE1D3] text-center max-w-xs w-full group hover:border-[#E85D04] transition-colors">
                
                <div className="flex items-center justify-center gap-2 text-xs font-bold text-[#3B1C47] uppercase tracking-wider mb-3">
                  <QrCode className="w-4 h-4 text-[#E85D04]" />
                  <span>Scan with Phone Camera</span>
                </div>

                {/* High quality scan ready QR image */}
                <div className="relative w-48 h-48 sm:w-56 sm:h-56 mx-auto bg-white p-2 border border-gray-100 rounded-xl">
                  <Image
                    src="/images/qr.png"
                    alt="Mini's Kitchen Instagram QR Code"
                    fill
                    className="object-contain p-1"
                  />
                </div>

                <p className="mt-3 text-xs font-semibold text-[#E85D04] tracking-tight">
                  @minisenterprise
                </p>
                <p className="text-[11px] text-gray-500 mt-0.5">
                  Direct link to our official Instagram page
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
