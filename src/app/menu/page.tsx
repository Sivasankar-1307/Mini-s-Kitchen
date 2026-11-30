import React from 'react';
import { Metadata } from 'next';
import { MenuPreview } from '@/components/MenuPreview';
import { EnquiryForm } from '@/components/EnquiryForm';
import { CONTACT_INFO } from '@/data/services';
import { Phone, MessageCircle } from 'lucide-react';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: "Food Menu | Mini's Kitchen Belgium",
  description: "Browse authentic Indian starters, curries, biryanis, homemade breads, and sweets by Mini's Kitchen Belgium.",
  path: '/menu',
});

export default function MenuPage() {
  return (
    <div className="pt-8 pb-16">
      
      {/* Page Banner */}
      <div className="bg-[#3B1C47] text-white py-12 px-4 mb-8">
        <div className="max-w-7xl mx-auto text-center space-y-3">
          <span className="text-xs font-bold text-[#E85D04] uppercase tracking-wider block">
            Handcrafted Indian Dishes
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold">
            Our Food Menu
          </h1>
          <p className="text-sm sm:text-base text-purple-200 max-w-2xl mx-auto">
            Traditional Indian recipes cooked fresh with authentic spice blends. Structured for easy customization and seasonal updates.
          </p>
        </div>
      </div>

      {/* Complete Interactive Menu */}
      <MenuPreview isFullPage={true} />

      {/* Order & Custom Dish Enquiry */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="bg-white rounded-3xl p-8 border border-[#EAE1D3] shadow-md grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-serif text-3xl font-bold text-[#3B1C47]">
              Looking for Special Dishes or Custom Menus?
            </h2>
            <p className="text-sm text-[#5F4E64] leading-relaxed">
              If there is a specific regional Indian dish, sweet, or dietary preference you would like for your takeaway or event, let us know!
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] text-white font-bold text-sm shadow-xs"
              >
                <MessageCircle className="w-4 h-4" />
                Custom Order on WhatsApp
              </a>
              <a
                href={`tel:${CONTACT_INFO.phoneClean}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#3B1C47] text-white font-bold text-sm shadow-xs"
              >
                <Phone className="w-4 h-4 text-[#E85D04]" />
                Call {CONTACT_INFO.phone}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <EnquiryForm defaultServiceType="takeaway" title="Takeaway & Food Enquiry" />
          </div>
        </div>
      </div>

    </div>
  );
}
