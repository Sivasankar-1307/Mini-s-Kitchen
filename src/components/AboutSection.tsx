'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, Sparkles, UtensilsCrossed, ShieldCheck, ArrowRight } from 'lucide-react';
import { CONTACT_INFO } from '@/data/services';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-16 md:py-24 bg-[#FAF6F0] border-b border-[#EAE1D3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Brand Logo & Visual Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md bg-white p-8 rounded-3xl border-2 border-[#E85D04]/30 shadow-xl space-y-6 text-center">
              
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 mx-auto rounded-full bg-[#FAF6F0] p-3 border-4 border-[#E85D04]/20 shadow-inner overflow-hidden">
                <Image
                  src="/images/logo.jpg"
                  alt="Mini's Kitchen Authentic Homemade Indian Food"
                  fill
                  className="object-contain p-2"
                />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold text-[#E85D04] uppercase tracking-wider block">
                  Take Home Made
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#3B1C47]">
                  Made with Care & Passion
                </h3>
                <p className="text-xs text-[#5F4E64] leading-relaxed">
                  Serving traditional Indian food for homes, parties, and cultural gatherings across Belgium.
                </p>
              </div>

              <div className="pt-4 border-t border-[#EAE1D3] grid grid-cols-2 gap-2 text-center text-xs">
                <div className="bg-[#FAF6F0] p-2.5 rounded-xl border border-[#EAE1D3]">
                  <strong className="block text-[#3B1C47] font-bold">100% Homemade</strong>
                  <span className="text-[10px] text-gray-500">Authentic Taste</span>
                </div>
                <div className="bg-[#FAF6F0] p-2.5 rounded-xl border border-[#EAE1D3]">
                  <strong className="block text-[#3B1C47] font-bold">Fresh Ingredients</strong>
                  <span className="text-[10px] text-gray-500">Traditional Spices</span>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Story & Philosophy */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3B1C47]/10 text-[#3B1C47] text-xs font-bold uppercase tracking-wider">
              <Heart className="w-4 h-4 text-[#E85D04]" />
              <span>From Our Kitchen to Your Table</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#3B1C47] tracking-tight">
              Authentic Indian Culinary Heritage in Belgium
            </h2>

            <p className="text-base sm:text-lg text-[#5F4E64] leading-relaxed">
              At <strong className="text-[#3B1C47]">Mini’s Kitchen</strong>, food is more than just a meal—it is a celebration of home, heritage, and bringing people together. We craft real homestyle recipes passed down through generations, using carefully ground spice blends and fresh local Belgian produce.
            </p>

            <div className="space-y-4 pt-2 text-sm text-[#5F4E64]">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-white rounded-lg border border-[#EAE1D3] text-[#E85D04] shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-bold text-[#3B1C47]">
                    Traditional Spice & Cooking Methods
                  </h4>
                  <p className="mt-1 text-xs sm:text-sm">
                    We believe in slow-cooked gravies, fragrant basmati rice dum-cooking, and hand-selected herbs that create genuine, rich flavors without shortcuts.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-white rounded-lg border border-[#EAE1D3] text-[#E85D04] shrink-0">
                  <UtensilsCrossed className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-bold text-[#3B1C47]">
                    Food Made for Sharing & Celebrations
                  </h4>
                  <p className="mt-1 text-xs sm:text-sm">
                    Whether serving 5 guests for a cozy takeaway or 1,000+ devotees for a major cultural festival, we prepare every dish with equal love and attention.
                  </p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-[#3B1C47] hover:bg-[#2D1236] text-white font-bold text-sm shadow-md transition-all"
              >
                <span>Get in Touch with Us</span>
                <ArrowRight className="w-4 h-4 text-[#E85D04]" />
              </Link>

              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#3B1C47] border border-[#EAE1D3] font-semibold text-sm hover:border-[#3B1C47] transition-all"
              >
                Chat on WhatsApp
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
