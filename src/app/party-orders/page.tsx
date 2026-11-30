import React from 'react';
import { Metadata } from 'next';
import { EnquiryForm } from '@/components/EnquiryForm';
import { PartyCombosSection } from '@/components/PartyCombosSection';
import { CONTACT_INFO } from '@/data/services';
import { PartyPopper, CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: "Party Orders | Mini's Kitchen Belgium",
  description: "Order handcrafted Indian food platters and festive meals for birthday parties, anniversaries, and family celebrations in Belgium.",
  path: '/party-orders',
});

export default function PartyOrdersPage() {
  return (
    <div className="pt-8 pb-16">
      
      {/* Banner */}
      <div className="bg-[#3B1C47] text-white py-14 px-4 mb-10">
        <div className="max-w-7xl mx-auto text-center space-y-3">
          <span className="text-xs font-bold text-[#E85D04] uppercase tracking-wider block">
            Made with Care for Celebrations
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold">
            Party Orders & Celebrations
          </h1>
          <p className="text-sm sm:text-base text-purple-200 max-w-2xl mx-auto">
            Delicious, authentic Indian party spreads tailored for birthdays, housewarmings, pujas, and family gatherings across Belgium.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Exclusive Party Combos Section */}
        <PartyCombosSection />

        {/* Intro Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E85D04]/10 text-[#E85D04] text-xs font-bold uppercase tracking-wider">
              <PartyPopper className="w-4 h-4" />
              <span>Tailored Party Meals</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#3B1C47]">
              Celebrate Special Moments with Authentic Indian Food
            </h2>

            <p className="text-base text-[#5F4E64] leading-relaxed">
              Planning a birthday party, housewarming, anniversary, or traditional puja gathering? We prepare rich, tasty party platters, biryanis, curries, and sweets customized to your preferences.
            </p>

            <ul className="space-y-3 text-sm text-[#2D1236]">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" />
                <span><strong>Flexible Portions:</strong> Perfect for small groups of 10-15 to larger parties of 50+ guests.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" />
                <span><strong>Mild & Kid-Friendly Options:</strong> Gentle spices for children and guests who prefer mild flavors.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" />
                <span><strong>Pure Veg & Non-Veg Combinations:</strong> Separate cooking care for pure vegetarian and non-veg dishes.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" />
                <span><strong>Fresh Hot Packaging:</strong> Ready for effortless serving at your venue or home.</span>
              </li>
            </ul>

            <div className="pt-2 flex flex-wrap gap-4">
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] text-white font-bold text-sm shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Party Enquiry
              </a>
              <a
                href={`tel:${CONTACT_INFO.phoneClean}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#3B1C47] text-white font-bold text-sm shadow-md"
              >
                <Phone className="w-4 h-4 text-[#E85D04]" />
                Call {CONTACT_INFO.phone}
              </a>
            </div>

          </div>

          <div className="lg:col-span-6">
            <EnquiryForm 
              defaultServiceType="party-orders"
              title="Party Order Enquiry"
              subtitle="Tell us your party date, guest count, and preferred dishes."
            />
          </div>

        </div>

      </div>

    </div>
  );
}
