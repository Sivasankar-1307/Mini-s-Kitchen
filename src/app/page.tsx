import React from 'react';
import type { Metadata } from 'next';
import { Hero } from '@/components/Hero';
import { Services } from '@/components/Services';
import { MenuPreview } from '@/components/MenuPreview';
import { CateringOverview } from '@/components/CateringOverview';
import { AboutSection } from '@/components/AboutSection';
import { ReviewCarousel } from '@/components/ReviewCarousel';
import { InstagramSection } from '@/components/InstagramSection';
import { EnquiryForm } from '@/components/EnquiryForm';
import { CONTACT_INFO } from '@/data/services';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  return (
    <div className="space-y-0">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Services Section */}
      <Services />

      {/* 3. Featured Menu Preview */}
      <MenuPreview isFullPage={false} />

      {/* 4. Catering Overview */}
      <CateringOverview />

      {/* 5. About / Culinary Story */}
      <AboutSection />

      {/* 6. Genuine Customer Review Carousel */}
      <ReviewCarousel />

      {/* 7. Instagram Section */}
      <InstagramSection />

      {/* 8. Main Contact & Enquiry Section */}
      <section id="contact" className="py-16 md:py-24 bg-[#FAF6F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold text-[#E85D04] uppercase tracking-wider block mb-2">
              Ready to Taste Authentic Indian Flavors?
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#3B1C47] tracking-tight">
              Get in Touch with Mini&apos;s Kitchen
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#5F4E64] leading-relaxed">
              We respond promptly to all takeaway orders, catering requests, and party planning enquiries across Belgium.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Quick Contact Cards */}
            <div className="lg:col-span-4 space-y-4">
              
              <div className="bg-white p-6 rounded-2xl border border-[#EAE1D3] shadow-xs flex items-start gap-4">
                <div className="p-3 bg-[#E85D04]/10 rounded-xl text-[#E85D04]">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-bold text-[#3B1C47]">
                    Call Us Direct
                  </h4>
                  <p className="text-xs text-gray-500 mb-2">Speak with Mini&apos;s Kitchen team</p>
                  <a
                    href={`tel:${CONTACT_INFO.phoneClean}`}
                    className="text-sm font-bold text-[#E85D04] hover:underline"
                  >
                    {CONTACT_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#EAE1D3] shadow-xs flex items-start gap-4">
                <div className="p-3 bg-[#25D366]/10 rounded-xl text-[#25D366]">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-bold text-[#3B1C47]">
                    WhatsApp Chat
                  </h4>
                  <p className="text-xs text-gray-500 mb-2">Quick response for orders & dates</p>
                  <a
                    href={CONTACT_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-[#25D366] hover:underline"
                  >
                    Start WhatsApp Chat →
                  </a>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#EAE1D3] shadow-xs flex items-start gap-4">
                <div className="p-3 bg-purple-50 rounded-xl text-[#3B1C47]">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-bold text-[#3B1C47]">
                    Email Address
                  </h4>
                  <p className="text-xs text-gray-500 mb-2">Send event details or proposals</p>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="text-xs font-bold text-[#3B1C47] hover:underline break-all"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>

              <div className="bg-[#3B1C47] text-white p-6 rounded-2xl shadow-md space-y-2">
                <div className="flex items-center gap-2 text-[#E85D04] font-bold text-sm">
                  <MapPin className="w-4 h-4" />
                  <span>Service Area</span>
                </div>
                <p className="text-xs text-purple-200 leading-relaxed">
                  Mini&apos;s Kitchen serves <strong>Belgium & surrounding areas</strong>. We deliver event catering and arrange takeaway pick-ups upon order confirmation.
                </p>
              </div>

            </div>

            {/* Interactive Enquiry Form */}
            <div className="lg:col-span-8">
              <EnquiryForm defaultServiceType="general" />
            </div>

          </div>

        </div>
      </section>
    </div>
  );
}
