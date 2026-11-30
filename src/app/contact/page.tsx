import React from 'react';
import { Metadata } from 'next';
import Image from 'next/image';
import { EnquiryForm } from '@/components/EnquiryForm';
import { CONTACT_INFO } from '@/data/services';
import { Phone, Mail, MapPin, MessageCircle, QrCode } from 'lucide-react';
import { InstagramIcon } from '@/components/InstagramIcon';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: "Contact Us | Mini's Kitchen Belgium",
  description: "Get in touch with Mini's Kitchen for takeaway orders, catering enquiries, and party planning across Belgium & surrounding areas.",
  path: '/contact',
});

export default function ContactPage() {
  return (
    <div className="pt-8 pb-16">
      
      {/* Banner */}
      <div className="bg-[#3B1C47] text-white py-14 px-4 mb-10">
        <div className="max-w-7xl mx-auto text-center space-y-3">
          <span className="text-xs font-bold text-[#E85D04] uppercase tracking-wider block">
            We are here to serve you
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold">
            Contact & Enquiries
          </h1>
          <p className="text-sm sm:text-base text-purple-200 max-w-2xl mx-auto">
            Connect with Mini&apos;s Kitchen for takeaway orders, catering for events, or customized party meals in Belgium.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Contact Info & QR Code */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-white p-8 rounded-3xl border border-[#EAE1D3] shadow-md space-y-6">
              <h2 className="font-serif text-2xl font-bold text-[#3B1C47] border-b border-[#EAE1D3] pb-4">
                Direct Contact Information
              </h2>

              <ul className="space-y-5">
                <li className="flex items-start gap-4">
                  <div className="p-3 bg-[#E85D04]/10 rounded-xl text-[#E85D04] shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#3B1C47] uppercase tracking-wider block">Phone Calls</span>
                    <a href={`tel:${CONTACT_INFO.phoneClean}`} className="text-base font-bold text-[#E85D04] hover:underline">
                      {CONTACT_INFO.phone}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="p-3 bg-[#25D366]/10 rounded-xl text-[#25D366] shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#3B1C47] uppercase tracking-wider block">WhatsApp Direct Chat</span>
                    <a href={CONTACT_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-base font-bold text-[#25D366] hover:underline">
                      +32 465 61 36 32
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="p-3 bg-purple-50 rounded-xl text-[#3B1C47] shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#3B1C47] uppercase tracking-wider block">Email Enquiries</span>
                    <a href={`mailto:${CONTACT_INFO.email}`} className="text-sm font-semibold text-[#3B1C47] hover:underline break-all">
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="p-3 bg-orange-50 rounded-xl text-[#E85D04] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#3B1C47] uppercase tracking-wider block">Service Area</span>
                    <span className="text-sm font-semibold text-[#5F4E64]">
                      {CONTACT_INFO.location}
                    </span>
                  </div>
                </li>
              </ul>

              <div className="pt-4 border-t border-[#EAE1D3] flex items-center justify-between">
                <span className="text-xs font-bold text-[#3B1C47]">Follow on Instagram</span>
                <a
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#E85D04] hover:underline flex items-center gap-1"
                >
                  <InstagramIcon className="w-4 h-4" />
                  {CONTACT_INFO.instagramHandle}
                </a>
              </div>
            </div>

            {/* Instagram QR Card */}
            <div className="bg-[#FAF6F0] p-6 rounded-3xl border-2 border-[#E85D04]/30 shadow-md flex items-center gap-6">
              <div className="relative w-32 h-32 bg-white p-2 rounded-xl border border-[#EAE1D3] shrink-0">
                <Image
                  src="/images/qr.png"
                  alt="Mini's Kitchen Instagram QR Code"
                  fill
                  className="object-contain p-1"
                />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-bold text-[#E85D04] uppercase tracking-wider block">
                  Scan to Follow
                </span>
                <h4 className="font-serif text-lg font-bold text-[#3B1C47]">
                  Instagram QR Code
                </h4>
                <p className="text-xs text-[#5F4E64]">
                  Scan with your smartphone camera to visit our official page @minisenterprise.
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Enquiry Form */}
          <div className="lg:col-span-7">
            <EnquiryForm 
              defaultServiceType="general"
              title="Send Us Your Enquiry"
              subtitle={`Fill out the form below. Your message will be sent directly to ${CONTACT_INFO.email}.`}
            />
          </div>

        </div>
      </div>

    </div>
  );
}
