'use client';

import React from 'react';
import Link from 'next/link';
import { ShoppingBag, UtensilsCrossed, PartyPopper, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SERVICES_DATA } from '@/data/services';

export const Services: React.FC = () => {
  const getIcon = (id: string) => {
    switch (id) {
      case 'takeaway':
        return <ShoppingBag className="w-8 h-8 text-[#E85D04]" />;
      case 'catering':
        return <UtensilsCrossed className="w-8 h-8 text-[#E85D04]" />;
      case 'party-orders':
        return <PartyPopper className="w-8 h-8 text-[#E85D04]" />;
      default:
        return <ShoppingBag className="w-8 h-8 text-[#E85D04]" />;
    }
  };

  const getHref = (id: string) => {
    switch (id) {
      case 'takeaway':
        return '/menu';
      case 'catering':
        return '/catering';
      case 'party-orders':
        return '/party-orders';
      default:
        return '/contact';
    }
  };

  return (
    <section id="services" className="py-16 md:py-24 bg-white border-b border-[#EAE1D3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-[#E85D04] uppercase tracking-wider block mb-2">
            What We Do
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#3B1C47] tracking-tight">
            Our Core Food Services
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#5F4E64] leading-relaxed">
            Whether you need a delicious weekend dinner at home, catering for a major event of 1,000+ guests, or food for a family party, we cook each dish with care.
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              className="bg-[#FAF6F0] rounded-2xl p-8 border border-[#EAE1D3] shadow-sm hover:shadow-md hover:border-[#E85D04]/40 transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-5">
                
                {/* Header Badge & Icon */}
                <div className="flex items-center justify-between">
                  <div className="p-3 bg-white rounded-xl shadow-2xs border border-[#EAE1D3] group-hover:scale-105 transition-transform">
                    {getIcon(service.id)}
                  </div>
                  {service.badge && (
                    <span className="text-[11px] font-bold text-[#3B1C47] bg-[#E85D04]/15 px-3 py-1 rounded-full">
                      {service.badge}
                    </span>
                  )}
                </div>

                {/* Title & Tagline */}
                <div>
                  <h3 className="font-serif text-2xl font-bold text-[#3B1C47]">
                    {service.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#E85D04] mt-1">
                    {service.tagline}
                  </p>
                </div>

                {/* Description */}
                <p className="text-sm text-[#5F4E64] leading-relaxed">
                  {service.description}
                </p>

                {/* Feature Bullet Points */}
                <ul className="space-y-2.5 pt-2 border-t border-[#EAE1D3]/80 text-xs text-[#2D1236]">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

              </div>

              {/* Action Button */}
              <div className="pt-8">
                <Link
                  href={getHref(service.id)}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#3B1C47] group-hover:bg-[#E85D04] text-white font-bold text-sm shadow-xs transition-colors duration-200"
                >
                  <span>{service.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
