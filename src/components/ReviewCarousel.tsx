'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Maximize2, X, Award, Quote } from 'lucide-react';
import { REVIEWS_DATA, ReviewItem } from '@/data/reviews';

export const ReviewCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [activeModalImage, setActiveModalImage] = useState<ReviewItem | null>(null);
  
  // Touch swipe handling
  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % REVIEWS_DATA.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + REVIEWS_DATA.length) % REVIEWS_DATA.length);
  }, []);

  // Continuous auto-slide (right to left movement)
  useEffect(() => {
    if (isPaused || activeModalImage) return;

    const interval = setInterval(() => {
      nextSlide();
    }, 3000); // 3 seconds per slide

    return () => clearInterval(interval);
  }, [isPaused, activeModalImage, nextSlide]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    const isLeftSwipe = distance > 40;
    const isRightSwipe = distance < -40;

    if (isLeftSwipe) {
      nextSlide();
    } else if (isRightSwipe) {
      prevSlide();
    }
    touchStartX.current = 0;
    touchEndX.current = 0;
  };

  return (
    <section id="reviews" className="py-16 md:py-24 bg-[#FAF6F0] relative overflow-hidden">
      {/* Decorative Warm Background Accents */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#E85D04]/30 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#3B1C47]/10 text-[#3B1C47] text-xs font-semibold uppercase tracking-wider mb-3">
            <Award className="w-4 h-4 text-[#E85D04]" />
            <span>Customer Appreciation & Community Trust</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#3B1C47] tracking-tight">
            Loved by Belgian Communities & Events
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#5F4E64] leading-relaxed">
            Genuine letters of appreciation, community recognitions, and festival testimonials from our clients across Belgium.
          </p>
        </div>

        {/* Main Carousel Area */}
        <div 
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Main Slide Card */}
          <div 
            className="bg-white rounded-2xl shadow-xl border border-[#EAE1D3] overflow-hidden transition-all duration-500 ease-in-out"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-0 items-center">
              
              {/* Image Preview Container (Preserves Aspect Ratio without cropping text) */}
              <div className="md:col-span-6 lg:col-span-7 bg-[#FAF6F0] p-4 sm:p-6 flex items-center justify-center min-h-[360px] sm:min-h-[440px] relative group border-b md:border-b-0 md:border-r border-[#EAE1D3]">
                <div className="relative w-full h-[340px] sm:h-[400px] shadow-sm rounded-lg overflow-hidden bg-white">
                  <Image
                    src={REVIEWS_DATA[currentIndex].imageSrc}
                    alt={REVIEWS_DATA[currentIndex].alt}
                    fill
                    className="object-contain p-2"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority
                  />
                </div>
                
                {/* Zoom / Fullscreen Button */}
                <button
                  onClick={() => setActiveModalImage(REVIEWS_DATA[currentIndex])}
                  className="absolute bottom-6 right-6 p-2.5 bg-[#3B1C47] text-white rounded-full shadow-lg opacity-95 hover:opacity-100 hover:bg-[#E85D04] transition-all transform hover:scale-105"
                  aria-label="View full uncropped review image"
                  title="Click to expand letter"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>

              {/* Text & Context Container */}
              <div className="md:col-span-6 lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between h-full space-y-6">
                <div>
                  <Quote className="w-8 h-8 text-[#E85D04]/40 mb-3" />
                  <span className="text-xs font-bold text-[#E85D04] uppercase tracking-wider block mb-1">
                    {REVIEWS_DATA[currentIndex].subtitle}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#3B1C47] mb-4">
                    {REVIEWS_DATA[currentIndex].title}
                  </h3>
                  
                  <blockquote className="text-sm sm:text-base text-[#5F4E64] italic leading-relaxed bg-[#FAF6F0] p-4 rounded-xl border-l-4 border-[#E85D04]">
                    {REVIEWS_DATA[currentIndex].highlightText}
                  </blockquote>
                </div>

                <div className="pt-4 border-t border-[#EAE1D3] flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-[#5F4E64]">
                    <span className="font-semibold text-[#3B1C47]">Verified Social Proof</span>
                    <span>•</span>
                    <span>{currentIndex + 1} of {REVIEWS_DATA.length}</span>
                  </div>

                  <button
                    onClick={() => setActiveModalImage(REVIEWS_DATA[currentIndex])}
                    className="text-xs font-semibold text-[#E85D04] hover:underline"
                  >
                    View Original Letter →
                  </button>
                </div>

              </div>

            </div>
          </div>

          {/* Left Arrow Button */}
          <button
            onClick={prevSlide}
            className="absolute left-2 sm:-left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white text-[#3B1C47] border border-[#EAE1D3] shadow-lg flex items-center justify-center hover:bg-[#E85D04] hover:text-white transition-all focus:outline-none z-10"
            aria-label="Previous review image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Right Arrow Button */}
          <button
            onClick={nextSlide}
            className="absolute right-2 sm:-right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white text-[#3B1C47] border border-[#EAE1D3] shadow-lg flex items-center justify-center hover:bg-[#E85D04] hover:text-white transition-all focus:outline-none z-10"
            aria-label="Next review image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center items-center gap-2 mt-6">
            {REVIEWS_DATA.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  currentIndex === idx
                    ? 'w-8 bg-[#E85D04]'
                    : 'w-2.5 bg-[#D9C8B4] hover:bg-[#3B1C47]'
                }`}
                aria-label={`Go to review ${idx + 1}`}
              />
            ))}
          </div>

        </div>

      </div>

      {/* Lightbox Modal for Uncropped Review View */}
      {activeModalImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200"
          onClick={() => setActiveModalImage(null)}
        >
          <div 
            className="relative max-w-4xl w-full max-h-[90vh] bg-white rounded-2xl p-4 shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center pb-3 border-b border-gray-200 mb-2">
              <div>
                <h4 className="font-serif text-lg font-bold text-[#3B1C47]">
                  {activeModalImage.title}
                </h4>
                <p className="text-xs text-[#E85D04] font-medium">
                  {activeModalImage.subtitle}
                </p>
              </div>
              <button
                onClick={() => setActiveModalImage(null)}
                className="p-2 text-gray-500 hover:text-black rounded-full hover:bg-gray-100 transition-colors"
                aria-label="Close image modal"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="relative w-full flex-1 min-h-[500px] bg-gray-50 rounded-lg overflow-hidden">
              <Image
                src={activeModalImage.imageSrc}
                alt={activeModalImage.alt}
                fill
                className="object-contain p-2"
                priority
              />
            </div>

            <p className="text-xs text-gray-500 text-center pt-2">
              Original letter of appreciation provided by client.
            </p>
          </div>
        </div>
      )}

    </section>
  );
};
