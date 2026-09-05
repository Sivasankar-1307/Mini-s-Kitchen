'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { Lock, Mail, ArrowRight, ShieldCheck, AlertCircle, Eye, EyeOff } from 'lucide-react';

const LOCAL_ADMIN_KEY = 'minis_kitchen_admin_session';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg('Please enter both Email and Password.');
      return;
    }

    setErrorMsg('');
    setIsSubmitting(true);

    try {
      if (isSupabaseConfigured) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) {
          setErrorMsg(error.message || 'Invalid email or password credentials.');
          setIsSubmitting(false);
          return;
        }

        if (data.session) {
          router.replace('/admin/dashboard');
          return;
        }
      }

      // Fallback local session for development
      if (typeof window !== 'undefined') {
        localStorage.setItem(
          LOCAL_ADMIN_KEY,
          JSON.stringify({ email, timestamp: new Date().toISOString() })
        );
      }
      router.replace('/admin/dashboard');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Login failed';
      setErrorMsg(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl border border-[#EAE1D3] shadow-2xl max-w-md w-full p-8 sm:p-10 space-y-6">
        
        {/* Header Branding */}
        <div className="text-center space-y-3">
          <div className="relative w-16 h-16 mx-auto bg-[#3B1C47] rounded-2xl p-2.5 shadow-md flex items-center justify-center">
            <Image
              src="/images/logo.jpg"
              alt="Mini's Kitchen Logo"
              fill
              className="object-contain p-1"
              unoptimized
            />
          </div>
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#E85D04] bg-[#E85D04]/10 px-3 py-1 rounded-full border border-[#E85D04]/20">
              MINIs Enterprise
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#3B1C47] mt-2">
              Admin Portal
            </h1>
            <p className="text-xs text-[#5F4E64] mt-1">
              Sign in to manage invoices and business records
            </p>
          </div>
        </div>

        {errorMsg && (
          <div className="p-3.5 bg-red-50 text-red-700 text-xs font-bold rounded-xl border border-red-200 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#3B1C47] uppercase tracking-wider mb-1.5">
              Admin Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@gmail.com"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#EAE1D3] text-xs font-medium focus:outline-none focus:border-[#E85D04] text-[#3B1C47]"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#3B1C47] uppercase tracking-wider mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-10 pr-10 py-3 rounded-xl border border-[#EAE1D3] text-xs font-medium focus:outline-none focus:border-[#E85D04] text-[#3B1C47]"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-3.5 text-gray-400 hover:text-[#3B1C47] transition-colors focus:outline-none"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#E85D04] hover:bg-[#D05000] text-white font-bold text-sm shadow-md transition-all group disabled:opacity-50 mt-2"
          >
            <span>{isSubmitting ? 'Authenticating...' : 'Sign In to Dashboard'}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="pt-4 border-t border-[#EAE1D3] text-center flex items-center justify-center gap-1.5 text-[11px] text-[#5F4E64]">
          <ShieldCheck className="w-4 h-4 text-[#15803D]" />
          <span>Protected by Supabase Authentication</span>
        </div>

      </div>
    </div>
  );
}
