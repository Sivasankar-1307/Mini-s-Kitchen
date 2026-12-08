'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Phone, Mail, MapPin, MessageCircle, Heart, ArrowUp } from 'lucide-react';
import { InstagramIcon } from '@/components/InstagramIcon';
import { CONTACT_INFO } from '@/data/services';

export const Footer: React.FC = () => {
  const pathname = usePathname();

  if (pathname?.startsWith('/admin')) {
    return null;
  }
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCookiePreferences = (e?: React.MouseEvent | React.TouchEvent) => {
    if (e) e.preventDefault();
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('open-cookie-preferences'));
      window.dispatchEvent(new Event('open-cookie-preferences'));
    }
  };

  return (
    <footer className="bg-[#3B1C47] text-white pt-14 pb-28 md:pb-12 border-t-4 border-[#E85D04]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-purple-800/60">
          
          {/* Column 1: Brand & Tagline */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 shrink-0 aspect-square rounded-full overflow-hidden border-2 border-[#E85D04] bg-white p-0.5">
                <Image
                  src="/images/logo.jpg"
                  alt="Mini's Kitchen Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-white">
                MINI&apos;S KITCHEN
              </span>
            </div>
            <p className="text-purple-200 text-sm leading-relaxed">
              &quot;Authentic Indian flavors from the heart of Europe.&quot;
            </p>
            <p className="text-xs text-purple-300/80">
              Crafting homestyle takeaway meals, traditional festival feasts, and custom party orders with love and care.
            </p>
            
            <div className="pt-2 flex items-center gap-3">
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-purple-900/60 hover:bg-[#E85D04] rounded-full text-white transition-colors"
                aria-label="Follow us on Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-purple-900/60 hover:bg-[#25D366] rounded-full text-white transition-colors"
                aria-label="Chat on WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#E85D04] mb-4">
              Explore Services
            </h3>
            <ul className="space-y-2.5 text-sm text-purple-200">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/menu" className="hover:text-white transition-colors">
                  Food Menu & Categories
                </Link>
              </li>
              <li>
                <Link href="/catering" className="hover:text-white transition-colors">
                  Event Catering Services
                </Link>
              </li>
              <li>
                <Link href="/party-orders" className="hover:text-white transition-colors">
                  Party Orders & Celebrations
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  Our Culinary Story
                </Link>
              </li>
              <li>
                <Link href="/#reviews" className="hover:text-white transition-colors">
                  Customer Appreciation
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact & Enquiries
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy & GDPR
                </Link>
              </li>
              <li>
                <button 
                  type="button"
                  onClick={openCookiePreferences}
                  className="hover:text-white text-purple-200 transition-colors text-left font-medium active:text-[#E85D04]"
                >
                  Cookie Preferences
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Service Area */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#E85D04] mb-4">
              Get in Touch
            </h3>
            <ul className="space-y-3.5 text-sm text-purple-200">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#E85D04] shrink-0 mt-0.5" />
                <div>
                  <span className="font-medium text-white block">Service Area</span>
                  <span className="text-xs text-purple-300">{CONTACT_INFO.location}</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#E85D04] shrink-0 mt-0.5" />
                <div>
                  <span className="font-medium text-white block">Phone / WhatsApp</span>
                  <a href={`tel:${CONTACT_INFO.phoneClean}`} className="hover:text-[#E85D04] transition-colors">
                    {CONTACT_INFO.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#E85D04] shrink-0 mt-0.5" />
                <div>
                  <span className="font-medium text-white block">Email Enquiries</span>
                  <a href={`mailto:${CONTACT_INFO.email}`} className="text-xs hover:text-[#E85D04] transition-colors break-all">
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 4: Instagram QR Code */}
          <div className="flex flex-col items-start md:items-end lg:items-start space-y-3">
            <h3 className="font-serif text-lg font-semibold text-[#E85D04]">
              Scan & Follow Us
            </h3>
            <p className="text-xs text-purple-200">
              Scan our Instagram QR code to see daily menu updates and event stories.
            </p>
            <div className="bg-white p-2 rounded-xl shadow-md inline-block border-2 border-[#E85D04]/40">
              <div className="relative w-28 h-28 sm:w-32 sm:h-32">
                <Image
                  src="/images/qr.png"
                  alt="Mini's Kitchen Instagram QR Code"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#E85D04] font-semibold hover:underline flex items-center gap-1"
            >
              <InstagramIcon className="w-3.5 h-3.5" />
              {CONTACT_INFO.instagramHandle}
            </a>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-purple-300/80">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1.5 text-center sm:text-left">
            <span>© {new Date().getFullYear()} Mini&apos;s Kitchen.</span>
            <Link href="/privacy" className="hover:text-white text-purple-200 underline decoration-purple-400/50">
              Privacy Policy
            </Link>
            <span>•</span>
            <button 
              type="button" 
              onClick={openCookiePreferences} 
              className="hover:text-white text-purple-200 underline decoration-purple-400/50 font-medium active:text-[#E85D04]"
            >
              Cookie Preferences
            </button>
          </div>
          
          <div className="flex items-center gap-4">
            <span className="text-purple-400 hidden xs:inline">Takeaway • Catering • Party Orders</span>
            <button
              onClick={scrollToTop}
              className="p-2 bg-purple-900/60 hover:bg-[#E85D04] text-white rounded-md transition-colors flex items-center gap-1"
              aria-label="Scroll back to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Top</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
