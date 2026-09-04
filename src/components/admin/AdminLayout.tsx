'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useAdminAuth } from '@/hooks/useAdminAuth';
import { LayoutDashboard, FileText, PlusCircle, LogOut, Menu, X, ShieldCheck } from 'lucide-react';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const pathname = usePathname();
  const { isLoading, logout } = useAdminAuth(true);
  const [isMobileOpen, setIsMobileOpen] = useState<boolean>(false);

  // If page is /admin/login, do not wrap with sidebar navigation
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#FAF6F0] flex items-center justify-center p-4">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-[#E85D04] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-bold text-[#3B1C47] uppercase tracking-wider">
            Loading Admin Workspace...
          </p>
        </div>
      </div>
    );
  }

  const navItems = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Invoices', href: '/admin/invoices', icon: FileText },
    { name: 'Create Invoice', href: '/admin/invoices/create', icon: PlusCircle },
  ];

  const currentPage = navItems.find((it) => pathname === it.href) || { name: 'Admin Portal' };

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#2D1236] flex flex-col md:flex-row pb-20 md:pb-0">
      
      {/* Sidebar Navigation for Desktop */}
      <aside className="hidden md:flex md:w-64 bg-[#3B1C47] text-white flex-col justify-between p-6 shrink-0 border-r-2 border-[#E85D04] sticky top-0 h-screen">
        <div className="space-y-8">
          
          {/* Admin Header */}
          <div className="space-y-3">
            <Link href="/admin/dashboard" className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-xl bg-white p-1 border border-purple-300 shrink-0">
                <Image
                  src="/images/logo.jpg"
                  alt="Mini's Kitchen"
                  fill
                  className="object-contain"
                  unoptimized
                />
              </div>
              <div>
                <h2 className="font-serif text-lg font-bold leading-tight">MINIs Enterprise</h2>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E85D04] bg-[#E85D04]/20 px-2 py-0.5 rounded-md inline-block">
                  Admin Panel
                </span>
              </div>
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all ${
                    isActive
                      ? 'bg-[#E85D04] text-white shadow-md'
                      : 'text-purple-200 hover:text-white hover:bg-purple-900/50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer / Logout */}
        <div className="pt-6 border-t border-purple-800/60 space-y-4">
          <div className="flex items-center gap-2 text-xs text-purple-200">
            <ShieldCheck className="w-4 h-4 text-[#E85D04]" />
            <span>Supabase Authenticated</span>
          </div>

          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-purple-400/30 text-purple-100 hover:text-white hover:bg-red-900/40 font-bold text-xs transition-colors"
          >
            <LogOut className="w-4 h-4 text-red-400" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile Top Bar */}
      <div className="md:hidden bg-[#3B1C47]/98 backdrop-blur-md text-white p-3.5 px-4 sticky top-0 z-40 flex items-center justify-between border-b-2 border-[#E85D04] shadow-md">
        <div className="flex items-center gap-3">
          <div className="relative w-8 h-8 rounded-lg bg-white p-0.5 shrink-0">
            <Image
              src="/images/logo.jpg"
              alt="Mini's Kitchen"
              fill
              className="object-contain"
              unoptimized
            />
          </div>
          <div>
            <span className="font-serif font-bold text-sm block leading-tight">MINIs Admin</span>
            <span className="text-[10px] text-[#E85D04] font-extrabold uppercase tracking-wider block">
              {currentPage.name}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="p-2 rounded-xl text-purple-200 hover:text-white bg-purple-900/40 border border-purple-700/50"
            aria-label="Toggle admin navigation menu"
          >
            {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer Overlay */}
      {isMobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex flex-col justify-end animate-in fade-in duration-200">
          <div className="bg-[#3B1C47] text-white p-6 rounded-t-3xl border-t-2 border-[#E85D04] space-y-6 shadow-2xl animate-in slide-in-from-bottom duration-300">
            <div className="flex items-center justify-between border-b border-purple-800/60 pb-4">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-xl bg-white p-1">
                  <Image
                    src="/images/logo.jpg"
                    alt="Mini's Kitchen"
                    fill
                    className="object-contain"
                    unoptimized
                  />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base">MINIs Enterprise</h3>
                  <span className="text-[10px] text-[#E85D04] font-bold uppercase tracking-wider">
                    Admin Portal
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsMobileOpen(false)}
                className="p-2 text-purple-200 hover:text-white rounded-lg"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3.5 rounded-xl font-bold text-sm transition-all ${
                      isActive
                        ? 'bg-[#E85D04] text-white shadow-md'
                        : 'text-purple-200 hover:bg-purple-900/50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="pt-2 border-t border-purple-800/60 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs text-purple-200">
                <ShieldCheck className="w-4 h-4 text-[#E85D04]" />
                <span>Supabase Protected</span>
              </div>
              <button
                onClick={() => {
                  setIsMobileOpen(false);
                  logout();
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-900/40 border border-red-500/30 text-red-200 font-bold text-xs hover:text-white"
              >
                <LogOut className="w-4 h-4 text-red-400" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Admin Workspace Viewport */}
      <main className="flex-1 p-4 sm:p-8 lg:p-10 max-w-7xl mx-auto w-full">
        {children}
      </main>

      {/* Mobile Sticky Bottom Quick Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#EAE1D3] shadow-[0_-4px_20px_rgba(59,28,71,0.1)] p-2">
        <div className="grid grid-cols-3 gap-1 max-w-md mx-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl transition-all ${
                  isActive
                    ? 'bg-[#3B1C47] text-white shadow-xs font-bold'
                    : 'text-[#5F4E64] hover:bg-gray-100 font-semibold'
                }`}
              >
                <Icon className={`w-4 h-4 mb-0.5 ${isActive ? 'text-[#E85D04]' : 'text-[#5F4E64]'}`} />
                <span className="text-[10px] leading-tight">{item.name}</span>
              </Link>
            );
          })}
        </div>
      </div>

    </div>
  );
};

