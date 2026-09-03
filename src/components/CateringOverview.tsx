'use client';

import React from 'react';
import Link from 'next/link';
import { Utensils, Users, Award, Calendar, CheckCircle2, ArrowRight, Phone } from 'lucide-react';
import { CATERING_EVENT_TYPES, CONTACT_INFO } from '@/data/services';

export const CateringOverview: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-white border-b border-[#EAE1D3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Information & Track Record */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E85D04]/10 text-[#E85D04] text-xs font-bold uppercase tracking-wider">
              <Award className="w-4 h-4" />
              <span>Proven Event Catering in Belgium</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#3B1C47] tracking-tight">
              Authentic Indian Catering for Special Occasions
            </h2>

            <p className="text-base sm:text-lg text-[#5F4E64] leading-relaxed">
              Mini’s Kitchen specializes in catering memorable Indian meals for cultural festivals, temple events, corporate gatherings, and private celebrations across Belgium and surrounding areas.
            </p>

            {/* Event Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {CATERING_EVENT_TYPES.map((event, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-[#FAF6F0] border border-[#EAE1D3]">
                  <h4 className="font-serif text-base font-bold text-[#3B1C47] flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#E85D04] shrink-0" />
                    {event.name}
                  </h4>
                  <p className="text-xs text-[#5F4E64] mt-1 pl-6">
                    {event.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Proven Scale Callout */}
            <div className="p-5 rounded-2xl bg-[#3B1C47] text-white space-y-2 border border-purple-900 shadow-md">
              <div className="flex items-center gap-2 text-[#E85D04] font-bold text-sm">
                <Users className="w-5 h-5" />
                <span>Capacity from 10 to 1000+ Guests</span>
              </div>
              <p className="text-xs text-purple-200 leading-relaxed">
                Trusted by organizations like <em>Hindu Dharma Sevaa Samithi (HDSS) Belgium</em> (Sri Srinivasa Kalyanam Mahaprasadam for 1,000+ devotees), <em>Amrithavarshini Music Event</em>, and <em>Belgium Kala Vedike Ugadi Utsava</em>.
              </p>
            </div>

            {/* Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-[#E85D04] hover:bg-[#D05000] text-white font-bold text-sm shadow-md transition-all"
              >
                <span>Request Catering Enquiry</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={`tel:${CONTACT_INFO.phoneClean}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#3B1C47] border border-[#EAE1D3] font-semibold text-sm hover:border-[#3B1C47] transition-all"
              >
                <Phone className="w-4 h-4 text-[#E85D04]" />
                Call {CONTACT_INFO.phone}
              </a>
            </div>

          </div>

          {/* Right Column: Visual Feature Box */}
          <div className="lg:col-span-5">
            <div className="bg-[#FAF6F0] p-8 rounded-3xl border-2 border-[#E85D04]/30 shadow-lg space-y-6">
              
              <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto border border-[#EAE1D3] shadow-xs">
                  <Utensils className="w-6 h-6 text-[#E85D04]" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#3B1C47]">
                  Catering Highlights
                </h3>
                <p className="text-xs text-[#5F4E64]">
                  Tailored to your event requirements
                </p>
              </div>

              <ul className="space-y-3.5 text-sm text-[#2D1236]">
                <li className="flex items-start gap-3 bg-white p-3.5 rounded-xl border border-[#EAE1D3]">
                  <span className="font-bold text-[#E85D04] text-lg">01</span>
                  <div>
                    <strong className="block text-[#3B1C47]">Custom Menu Planning</strong>
                    <span className="text-xs text-[#5F4E64]">Select your favorite curries, biryanis, starters & desserts.</span>
                  </div>
                </li>

                <li className="flex items-start gap-3 bg-white p-3.5 rounded-xl border border-[#EAE1D3]">
                  <span className="font-bold text-[#E85D04] text-lg">02</span>
                  <div>
                    <strong className="block text-[#3B1C47]">Dietary Care</strong>
                    <span className="text-xs text-[#5F4E64]">Pure Vegetarian, Vegan, Kid-friendly & Non-Veg options available.</span>
                  </div>
                </li>

                <li className="flex items-start gap-3 bg-white p-3.5 rounded-xl border border-[#EAE1D3]">
                  <span className="font-bold text-[#E85D04] text-lg">03</span>
                  <div>
                    <strong className="block text-[#3B1C47]">Punctual Belgian Delivery</strong>
                    <span className="text-xs text-[#5F4E64]">Food delivered hot, fresh, and perfectly packaged.</span>
                  </div>
                </li>
              </ul>

              <div className="text-center pt-2">
                <Link
                  href="/contact"
                  className="text-xs font-bold text-[#E85D04] hover:underline"
                >
                  Fill out our Catering Enquiry Form →
                </Link>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
