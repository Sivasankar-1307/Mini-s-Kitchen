import React from 'react';
import { Metadata } from 'next';
import { CateringOverview } from '@/components/CateringOverview';
import { ReviewCarousel } from '@/components/ReviewCarousel';
import { EnquiryForm } from '@/components/EnquiryForm';
import { CONTACT_INFO } from '@/data/services';
import { ShieldCheck, Award, Users, CheckCircle2 } from 'lucide-react';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: "Event Catering | Mini's Kitchen Belgium",
  description: "Authentic Indian catering for events, festivals, corporate functions, and celebrations across Belgium and surrounding areas.",
  path: '/catering',
});

export default function CateringPage() {
  return (
    <div className="pt-8 pb-16">
      
      {/* Banner */}
      <div className="bg-[#3B1C47] text-white py-14 px-4 mb-8">
        <div className="max-w-7xl mx-auto text-center space-y-3">
          <span className="text-xs font-bold text-[#E85D04] uppercase tracking-wider block">
            Serves 10 to 1000+ Guests Across Belgium
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold">
            Event Catering Services
          </h1>
          <p className="text-sm sm:text-base text-purple-200 max-w-2xl mx-auto">
            From intimate private dinners to large-scale cultural Mahaprasadam events, we deliver authentic Indian food prepared with passion and precision.
          </p>
        </div>
      </div>

      {/* Catering Detailed Overview */}
      <CateringOverview />

      {/* Social Proof / Letters of Appreciation */}
      <ReviewCarousel />

      {/* Catering Form Section */}
      <div id="catering-form" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-8">
          <h2 className="font-serif text-3xl font-bold text-[#3B1C47]">
            Request a Catering Proposal
          </h2>
          <p className="text-sm text-[#5F4E64] mt-2">
            Share your event date, estimated guests, and preferred menu options. We will get back to you promptly!
          </p>
        </div>

        <EnquiryForm 
          defaultServiceType="catering"
          title="Catering Enquiry Form"
          subtitle={`Directly delivered to ${CONTACT_INFO.email} & WhatsApp ${CONTACT_INFO.phone}`}
        />
      </div>

    </div>
  );
}
