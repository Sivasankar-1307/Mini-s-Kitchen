'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, UtensilsCrossed, PartyPopper, ArrowRight, ShieldCheck, Heart, Sparkles } from 'lucide-react';
import { CONTACT_INFO } from '@/data/services';

export const Hero: React.FC = () => {
  return (
    <section className="relative bg-[#FAF6F0] pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-[#EAE1D3] overflow-hidden">
      
      {/* Decorative Warm Background Accents */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-[#E85D04]/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-[#3B1C47]/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Brand Message & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Location & Authenticity Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E85D04]/10 text-[#E85D04] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>Authentic Homemade Indian Food in Belgium</span>
            </div>

            {/* Main Brand Title & Subtitle */}
            <div className="space-y-3">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#3B1C47] tracking-tight leading-[1.15]">
                MINI&apos;S KITCHEN
              </h1>
              <p className="font-serif text-2xl sm:text-3xl text-[#E85D04] font-medium italic">
                &quot;Authentic Indian flavors from the heart of Europe&quot;
              </p>
            </div>

            {/* Value Proposition */}
            <p className="text-base sm:text-lg text-[#5F4E64] max-w-2xl leading-relaxed mx-auto lg:mx-0">
              Crafting traditional Indian culinary experiences across Belgium. From delicious homestyle takeaway meals to grand festival catering and custom celebration orders.
            </p>

            {/* Three Core Services Quick Callout */}
            <div className="pt-2 grid grid-cols-3 gap-2 sm:gap-4 max-w-lg mx-auto lg:mx-0">
              <div className="bg-white p-3 rounded-xl border border-[#EAE1D3] shadow-2xs text-center flex flex-col items-center">
                <ShoppingBag className="w-5 h-5 text-[#E85D04] mb-1" />
                <span className="text-xs font-bold text-[#3B1C47]">Takeaway</span>
                <span className="text-[10px] text-gray-500">Fresh Pick-up</span>
              </div>

              <div className="bg-white p-3 rounded-xl border border-[#EAE1D3] shadow-2xs text-center flex flex-col items-center">
                <UtensilsCrossed className="w-5 h-5 text-[#E85D04] mb-1" />
                <span className="text-xs font-bold text-[#3B1C47]">Catering</span>
                <span className="text-[10px] text-gray-500">10 to 1000+ Guests</span>
              </div>

              <div className="bg-white p-3 rounded-xl border border-[#EAE1D3] shadow-2xs text-center flex flex-col items-center">
                <PartyPopper className="w-5 h-5 text-[#E85D04] mb-1" />
                <span className="text-xs font-bold text-[#3B1C47]">Party Orders</span>
                <span className="text-[10px] text-gray-500">Custom Platters</span>
              </div>
            </div>

            {/* Primary & Secondary Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#E85D04] hover:bg-[#D05000] text-white font-bold text-base shadow-md hover:shadow-lg transition-all duration-200"
              >
                <span>Order / Enquire Now</span>
                <ArrowRight className="w-5 h-5" />
              </Link>

              <Link
                href="/menu"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white text-[#3B1C47] border border-[#EAE1D3] hover:border-[#3B1C47] font-semibold text-base shadow-2xs transition-all duration-200"
              >
                <span>Explore Menu</span>
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-[#5F4E64] font-medium">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#15803D]" />
                <span>Serving Belgium & Surrounding Areas</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Heart className="w-4 h-4 text-[#E85D04]" />
                <span>100% Homestyle Preparation</span>
              </div>
            </div>

          </div>

          {/* Right Column: Handcrafted Logo Showcase & Brand Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md bg-white p-6 sm:p-8 rounded-3xl border-2 border-[#E85D04]/30 shadow-xl text-center space-y-6">
              
              {/* Highlight Ribbon */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#3B1C47] text-[#FAF6F0] text-xs font-bold px-4 py-1.5 rounded-full shadow-md uppercase tracking-wider">
                Handcrafted with Love
              </div>

              {/* Logo Frame */}
              <div className="relative w-48 h-48 sm:w-56 sm:h-56 mx-auto rounded-full bg-[#FAF6F0] p-3 border-4 border-[#E85D04]/20 shadow-inner flex items-center justify-center overflow-hidden mt-2">
                <Image
                  src="/images/logo.jpg"
                  alt="Mini's Kitchen Official Brand Logo"
                  fill
                  className="object-contain p-2"
                  priority
                />
              </div>

              <div className="space-y-1">
                <h3 className="font-serif text-xl font-bold text-[#3B1C47]">
                  Taste the Tradition
                </h3>
                <p className="text-xs text-[#5F4E64]">
                  Pure Indian cooking with hand-ground spices & fresh local Belgian produce.
                </p>
              </div>

              <div className="pt-2 border-t border-[#EAE1D3] flex items-center justify-between text-xs font-semibold text-[#3B1C47]">
                <span>Contact: {CONTACT_INFO.phone}</span>
                <a 
                  href={CONTACT_INFO.whatsappUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#25D366] hover:underline"
                >
                  WhatsApp Chat →
                </a>
              </div>

            </div>
          </div>

        </div>
      </div>

    </section>
  );
};
