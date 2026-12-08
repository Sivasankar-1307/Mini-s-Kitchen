'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Phone, MessageCircle, Menu as MenuIcon, X, MapPin, ShoppingBag } from 'lucide-react';
import { CONTACT_INFO } from '@/data/services';
import { useCart } from '@/context/CartContext';

export const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const { totalCount, setIsCartOpen } = useCart();

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Menu', href: '/menu' },
    { name: 'Catering', href: '/catering' },
    { name: 'Party Orders', href: '/party-orders' },
    { name: 'About Us', href: '/about' },
    { name: 'Reviews', href: '/#reviews' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-200">
      {/* Top Announcement Bar */}
      <div className="bg-[#3B1C47] text-white text-xs sm:text-sm py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-2 font-medium">
            <MapPin className="w-3.5 h-3.5 text-[#E85D04]" />
            <span>Serving <strong>Belgium & surrounding areas</strong></span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-xs">
            <a 
              href={`tel:${CONTACT_INFO.phoneClean}`}
              className="flex items-center gap-1.5 hover:text-[#E85D04] transition-colors"
            >
              <Phone className="w-3 h-3 text-[#E85D04]" />
              <span>{CONTACT_INFO.phone}</span>
            </a>
            <span className="text-purple-300/40">|</span>
            <a 
              href={CONTACT_INFO.whatsappUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-1.5 hover:text-green-400 transition-colors"
            >
              <MessageCircle className="w-3 h-3 text-green-400" />
              <span>WhatsApp Chat</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div 
        className={`w-full transition-all duration-300 border-b ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-sm shadow-md border-[#EAE1D3]' 
            : 'bg-[#FAF6F0] border-[#EAE1D3]/70'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-2">
          
          {/* Logo & Brand Identity */}
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 min-w-0 group focus:outline-none">
            <div className="relative w-12 h-12 sm:w-14 sm:h-14 shrink-0 aspect-square overflow-hidden rounded-full border-2 border-[#E85D04]/30 shadow-sm bg-white p-0.5 group-hover:border-[#E85D04] transition-colors">
              <Image 
                src="/images/logo.jpg"
                alt="Mini's Kitchen Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-serif text-base sm:text-2xl font-bold text-[#3B1C47] tracking-tight leading-tight group-hover:text-[#E85D04] transition-colors">
                MINI&apos;S KITCHEN
              </span>
              <span className="text-[9px] sm:text-xs text-[#E85D04] font-semibold tracking-wider uppercase mt-0.5 sm:mt-1 truncate">
                Take Home Made • Belgium
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    isActive
                      ? 'text-[#E85D04] bg-[#E85D04]/10 font-semibold'
                      : 'text-[#2D1236] hover:text-[#E85D04] hover:bg-white/60'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Callouts & Cart Button */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative inline-flex items-center gap-2 px-3.5 py-2 text-sm font-semibold text-[#3B1C47] bg-white border border-[#EAE1D3] rounded-lg hover:border-[#E85D04] transition-all shadow-xs group"
              aria-label="View Cart"
            >
              <ShoppingBag className="w-4 h-4 text-[#E85D04] group-hover:scale-110 transition-transform" />
              <span>Cart</span>
              {totalCount > 0 && (
                <span className="ml-1 inline-flex items-center justify-center px-2 py-0.5 text-xs font-bold text-white bg-[#E85D04] rounded-full">
                  {totalCount}
                </span>
              )}
            </button>

            <a
              href={`tel:${CONTACT_INFO.phoneClean}`}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-semibold text-[#3B1C47] bg-white border border-[#EAE1D3] rounded-lg hover:border-[#3B1C47] transition-all shadow-xs"
            >
              <Phone className="w-4 h-4 text-[#E85D04]" />
              <span>Call Us</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#E85D04] hover:bg-[#D05000] rounded-lg shadow-sm transition-all hover:shadow duration-200"
            >
              Enquire Now
            </Link>
          </div>

          {/* Mobile Right Bar: Cart & Hamburger */}
          <div className="flex items-center lg:hidden gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center justify-center p-2 text-[#3B1C47] bg-white border border-[#EAE1D3] rounded-lg shadow-xs"
              aria-label="View Cart"
            >
              <ShoppingBag className="w-5 h-5 text-[#E85D04]" />
              {totalCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 inline-flex items-center justify-center w-5 h-5 text-[10px] font-bold text-white bg-[#E85D04] rounded-full border-2 border-white">
                  {totalCount}
                </span>
              )}
            </button>

            <Link
              href="/contact"
              className="px-3 py-1.5 text-xs font-semibold text-white bg-[#E85D04] rounded-md shadow-xs"
            >
              Enquire
            </Link>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-[#3B1C47] rounded-lg hover:bg-black/5 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-down Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#EAE1D3] shadow-lg animate-in slide-in-from-top-2 duration-200">
          <div className="px-4 pt-3 pb-6 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-3 py-2.5 rounded-md text-base font-medium ${
                  pathname === link.href
                    ? 'text-[#E85D04] bg-[#E85D04]/10 font-bold'
                    : 'text-[#2D1236] hover:bg-[#FAF6F0]'
                }`}
              >
                {link.name}
              </Link>
            ))}

            <div className="pt-4 border-t border-[#EAE1D3] grid grid-cols-2 gap-2 mt-4">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsCartOpen(true);
                }}
                className="flex items-center justify-center gap-2 py-2.5 px-3 text-sm font-medium text-[#3B1C47] bg-[#FAF6F0] rounded-lg border border-[#EAE1D3]"
              >
                <ShoppingBag className="w-4 h-4 text-[#E85D04]" />
                Cart ({totalCount})
              </button>
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-2.5 px-3 text-sm font-medium text-white bg-[#25D366] rounded-lg shadow-xs"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
