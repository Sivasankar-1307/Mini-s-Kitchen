import React from 'react';
import { Metadata } from 'next';
import { AboutSection } from '@/components/AboutSection';
import { ReviewCarousel } from '@/components/ReviewCarousel';
import { InstagramSection } from '@/components/InstagramSection';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: "About Us | Mini's Kitchen Belgium",
  description: "Learn about Mini's Kitchen's food philosophy, homestyle Indian recipes, and commitment to community catering in Belgium.",
  path: '/about',
});

export default function AboutPage() {
  return (
    <div className="pt-8 pb-16">
      
      {/* Banner */}
      <div className="bg-[#3B1C47] text-white py-14 px-4 mb-8">
        <div className="max-w-7xl mx-auto text-center space-y-3">
          <span className="text-xs font-bold text-[#E85D04] uppercase tracking-wider block">
            Authentic Indian Flavors from the Heart of Europe
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold">
            About Mini&apos;s Kitchen
          </h1>
          <p className="text-sm sm:text-base text-purple-200 max-w-2xl mx-auto">
            Bringing the warmth, rich aroma, and traditional taste of homemade Indian cooking to homes and events across Belgium.
          </p>
        </div>
      </div>

      {/* Main About Component */}
      <AboutSection />

      {/* Social Proof */}
      <ReviewCarousel />

      {/* Instagram Community */}
      <InstagramSection />

    </div>
  );
}
