'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Cookie, ShieldCheck, X, Check, Settings, Info } from 'lucide-react';

interface CookiePreferences {
  necessary: boolean; // Always true
  analytics: boolean;
  marketing: boolean;
}

const STORAGE_KEY = 'minis_kitchen_cookie_consent';

export const CookieBanner: React.FC = () => {
  const pathname = usePathname();
  const [showBanner, setShowBanner] = useState<boolean>(false);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [preferences, setPreferences] = useState<CookiePreferences>({
    necessary: true,
    analytics: true,
    marketing: false,
  });

  useEffect(() => {
    // Check if consent has already been saved
    try {
      const savedConsent = localStorage.getItem(STORAGE_KEY);
      if (savedConsent) {
        const parsed = JSON.parse(savedConsent);
        setPreferences({
          necessary: true,
          analytics: Boolean(parsed.analytics),
          marketing: Boolean(parsed.marketing),
        });
      } else {
        // Show banner if no consent choice has been saved
        setShowBanner(true);
      }
    } catch {
      setShowBanner(true);
    }

    // Listen for custom event triggered from footer link
    const handleOpenPreferences = (e?: Event) => {
      if (e) e.preventDefault();
      setShowBanner(false);
      setShowModal(true);
    };

    window.addEventListener('open-cookie-preferences', handleOpenPreferences);
    return () => {
      window.removeEventListener('open-cookie-preferences', handleOpenPreferences);
    };
  }, []);

  const saveConsent = (prefs: CookiePreferences) => {
    try {
      const consentData = {
        timestamp: new Date().toISOString(),
        necessary: true,
        analytics: prefs.analytics,
        marketing: prefs.marketing,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(consentData));
    } catch (e) {
      console.error('Failed to save cookie preferences', e);
    }
    setPreferences(prefs);
    setShowBanner(false);
    setShowModal(false);
  };

  const handleAcceptAll = () => {
    saveConsent({ necessary: true, analytics: true, marketing: true });
  };

  const handleRejectNonEssential = () => {
    saveConsent({ necessary: true, analytics: false, marketing: false });
  };

  const handleSavePreferences = () => {
    saveConsent(preferences);
  };

  if (pathname?.startsWith('/admin') || (!showBanner && !showModal)) {
    return null;
  }

  return (
    <>
      {/* Floating Cookie Consent Banner */}
      {showBanner && !showModal && (
        <div 
          role="dialog"
          aria-live="polite"
          aria-label="Cookie Consent Banner"
          className="fixed bottom-0 inset-x-0 z-[60] p-4 sm:p-6 bg-[#3B1C47]/98 backdrop-blur-md text-white border-t-2 border-[#E85D04] shadow-[0_-8px_30px_rgba(0,0,0,0.3)] transition-all duration-300 animate-in slide-in-from-bottom-5"
        >
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            
            {/* Description & Info */}
            <div className="flex items-start gap-3.5 flex-1 pr-2">
              <div className="p-2.5 bg-[#E85D04]/20 rounded-xl text-[#E85D04] shrink-0 mt-0.5">
                <Cookie className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="font-serif font-bold text-base text-white flex items-center gap-2">
                  We Value Your Privacy
                </h4>
                <p className="text-xs sm:text-sm text-purple-100/90 leading-relaxed max-w-3xl">
                  We use cookies and local storage to enhance your browsing experience, provide interactive maps and social content, and analyze site usage. By clicking &quot;Accept All&quot;, you consent to our use of cookies. Learn more in our{' '}
                  <Link href="/privacy" className="text-[#E85D04] hover:underline font-semibold">
                    Privacy Policy
                  </Link>.
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0 w-full md:w-auto pt-2 md:pt-0">
              <button
                onClick={() => setShowModal(true)}
                className="flex-1 md:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-purple-400/40 text-purple-100 hover:text-white hover:bg-purple-900/60 font-semibold text-xs transition-colors"
              >
                <Settings className="w-3.5 h-3.5" />
                <span>Customize</span>
              </button>

              <button
                onClick={handleRejectNonEssential}
                className="flex-1 md:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-purple-300/30 text-purple-200 hover:bg-purple-900/40 font-semibold text-xs transition-colors"
              >
                Reject Non-Essential
              </button>

              <button
                onClick={handleAcceptAll}
                className="flex-1 md:flex-none inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#E85D04] hover:bg-[#D05000] text-white font-bold text-xs shadow-md transition-all duration-200"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Accept All</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Cookie Preferences Modal */}
      {showModal && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-modal-title"
        >
          <div className="bg-[#FAF6F0] rounded-2xl border border-[#EAE1D3] shadow-2xl max-w-lg w-full overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Header */}
            <div className="bg-[#3B1C47] text-white p-5 sm:p-6 flex items-center justify-between border-b-2 border-[#E85D04]">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 text-[#E85D04]" />
                <div>
                  <h3 id="cookie-modal-title" className="font-serif font-bold text-lg leading-tight">
                    Cookie Preferences
                  </h3>
                  <p className="text-xs text-purple-200 mt-0.5">
                    Manage how Mini&apos;s Kitchen uses cookies on this website.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="p-1.5 rounded-lg text-purple-200 hover:text-white hover:bg-purple-900/60 transition-colors"
                aria-label="Close preferences"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Body */}
            <div className="p-5 sm:p-6 overflow-y-auto space-y-5 text-[#3B1C47]">
              
              {/* Category 1: Strictly Necessary */}
              <div className="bg-white p-4 rounded-xl border border-[#EAE1D3] shadow-sm">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-[#3B1C47]">Strictly Necessary</span>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                      Always Active
                    </span>
                  </div>
                </div>
                <p className="text-xs text-[#5F4E64] leading-relaxed">
                  These cookies and local storage items are essential for the security, stability, and basic functioning of our website (e.g. saving your cookie consent choice). They cannot be turned off.
                </p>
              </div>

              {/* Category 2: Analytics & Performance */}
              <div className="bg-white p-4 rounded-xl border border-[#EAE1D3] shadow-sm">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <span className="font-bold text-sm text-[#3B1C47]">Analytics & Performance</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={preferences.analytics}
                      onChange={(e) => setPreferences({ ...preferences, analytics: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#E85D04]"></div>
                  </label>
                </div>
                <p className="text-xs text-[#5F4E64] leading-relaxed">
                  Allows us to count aggregate visits and traffic sources so we can measure and improve the performance of our website and takeaway menu listings.
                </p>
              </div>

              {/* Category 3: Functional & Experience */}
              <div className="bg-white p-4 rounded-xl border border-[#EAE1D3] shadow-sm">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <span className="font-bold text-sm text-[#3B1C47]">Functional & Social Media</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={preferences.marketing}
                      onChange={(e) => setPreferences({ ...preferences, marketing: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#E85D04]"></div>
                  </label>
                </div>
                <p className="text-xs text-[#5F4E64] leading-relaxed">
                  Enables enhanced functionality such as embedded Instagram photo feeds, interactive location maps, and WhatsApp instant messaging previews.
                </p>
              </div>

              <div className="p-3 bg-purple-50 rounded-xl border border-purple-100 flex items-start gap-2.5">
                <Info className="w-4 h-4 text-[#3B1C47] shrink-0 mt-0.5" />
                <p className="text-[11px] text-[#5F4E64] leading-snug">
                  You can update your cookie preferences at any time by clicking the &quot;Cookie Preferences&quot; link in the website footer.
                </p>
              </div>

            </div>

            {/* Modal Footer Actions */}
            <div className="bg-gray-50 border-t border-[#EAE1D3] p-4 sm:p-5 flex items-center justify-end gap-3">
              <button
                onClick={handleRejectNonEssential}
                className="px-4 py-2.5 rounded-xl border border-gray-300 text-gray-700 font-semibold text-xs hover:bg-gray-100 transition-colors"
              >
                Reject Non-Essential
              </button>
              <button
                onClick={handleSavePreferences}
                className="px-5 py-2.5 rounded-xl bg-[#E85D04] hover:bg-[#D05000] text-white font-bold text-xs shadow-md transition-all duration-200"
              >
                Save Preferences
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
};
