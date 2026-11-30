import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, Mail, Phone, MapPin, Lock, Cookie, FileText, CheckCircle2, ArrowLeft } from 'lucide-react';
import { CONTACT_INFO } from '@/data/services';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy & GDPR Compliance | Mini's Kitchen Belgium",
  description: "Learn how Mini's Kitchen protects your personal information and respects EU GDPR standards for food orders, takeaway, and catering services in Belgium.",
  path: '/privacy',
});

export default function PrivacyPolicyPage() {
  const lastUpdated = "September 2, 2026";

  return (
    <div className="bg-[#FAF6F0] min-h-screen text-[#2D1236]">
      
      {/* Header Banner */}
      <section className="bg-[#3B1C47] text-white py-12 sm:py-16 relative border-b-4 border-[#E85D04]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-purple-200 hover:text-[#E85D04] transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <div className="flex items-center gap-3 text-[#E85D04] mb-3">
            <ShieldCheck className="w-8 h-8" />
            <span className="text-xs uppercase font-bold tracking-widest bg-[#E85D04]/20 px-3 py-1 rounded-full text-[#E85D04]">
              EU GDPR Compliant
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Privacy Policy & Data Protection
          </h1>
          
          <p className="text-sm sm:text-base text-purple-200 max-w-2xl leading-relaxed">
            At Mini&apos;s Kitchen, we are committed to safeguarding your privacy and protecting your personal data in full compliance with the European Union General Data Protection Regulation (EU GDPR).
          </p>

          <p className="text-xs text-purple-300/80 mt-4">
            Last Updated: <strong>{lastUpdated}</strong>
          </p>
        </div>
      </section>

      {/* Main Document Content */}
      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-white rounded-2xl p-6 sm:p-12 border border-[#EAE1D3] shadow-md space-y-10">
            
            {/* Section 1: Overview & Data Controller */}
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 text-[#3B1C47]">
                <FileText className="w-5 h-5 text-[#E85D04]" />
                <h2 className="font-serif text-xl sm:text-2xl font-bold">
                  1. Data Controller Identification
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#5F4E64] leading-relaxed">
                This Privacy Policy applies to personal data collected by <strong>Mini&apos;s Kitchen</strong> (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;), providing authentic homestyle Indian takeaway food, custom party orders, and event catering services in Belgium.
              </p>
              <div className="bg-[#FAF6F0] p-4 rounded-xl border border-[#EAE1D3] text-xs sm:text-sm text-[#3B1C47] space-y-2">
                <p><strong>Business Name:</strong> Mini&apos;s Kitchen</p>
                <p><strong>Service Area:</strong> {CONTACT_INFO.location}</p>
                <p><strong>Contact Email:</strong> <a href={`mailto:${CONTACT_INFO.email}`} className="text-[#E85D04] font-semibold hover:underline">{CONTACT_INFO.email}</a></p>
                <p><strong>Contact Phone / WhatsApp:</strong> <a href={`tel:${CONTACT_INFO.phoneClean}`} className="text-[#E85D04] font-semibold hover:underline">{CONTACT_INFO.phone}</a></p>
              </div>
            </div>

            {/* Section 2: Data We Collect */}
            <div className="space-y-4 pt-6 border-t border-[#EAE1D3]">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#3B1C47]">
                2. Information We Collect
              </h2>
              <p className="text-sm text-[#5F4E64] leading-relaxed">
                We only collect minimal personal information necessary to fulfill your catering inquiries, takeaway food orders, and party bookings:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-[#FAF6F0] border border-[#EAE1D3]">
                  <h3 className="font-bold text-sm text-[#3B1C47] mb-1">Voluntary Contact Details</h3>
                  <p className="text-xs text-[#5F4E64]">
                    Name, email address, phone number / WhatsApp number provided when submitting an inquiry form or communicating via email or chat.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#FAF6F0] border border-[#EAE1D3]">
                  <h3 className="font-bold text-sm text-[#3B1C47] mb-1">Event & Order Requirements</h3>
                  <p className="text-xs text-[#5F4E64]">
                    Date of event, expected guest count, delivery/pickup location in Belgium, dietary preferences, and menu choices.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 3: How We Use Data */}
            <div className="space-y-4 pt-6 border-t border-[#EAE1D3]">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#3B1C47]">
                3. Purpose & Legal Basis of Processing
              </h2>
              <p className="text-sm text-[#5F4E64] leading-relaxed">
                Under EU GDPR Article 6, we process your personal data under the following legal bases:
              </p>
              <ul className="space-y-3 text-sm text-[#5F4E64]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                  <span><strong>Performance of a Contract:</strong> To quote prices, prepare food orders, and coordinate catering delivery for your events.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                  <span><strong>Legitimate Interest:</strong> To respond to customer inquiries and improve our culinary offerings based on feedback.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                  <span><strong>Consent:</strong> When you voluntarily reach out via WhatsApp, email, or save cookie preferences on our site.</span>
                </li>
              </ul>
            </div>

            {/* Section 4: Cookies & Storage */}
            <div className="space-y-4 pt-6 border-t border-[#EAE1D3]">
              <div className="flex items-center gap-2.5 text-[#3B1C47]">
                <Cookie className="w-5 h-5 text-[#E85D04]" />
                <h2 className="font-serif text-xl sm:text-2xl font-bold">
                  4. Cookies & Local Storage Policy
                </h2>
              </div>
              <p className="text-sm text-[#5F4E64] leading-relaxed">
                Our website uses cookies and browser local storage to maintain site security, remember your privacy preferences, and analyze site performance.
              </p>
              
              <div className="space-y-3 text-xs sm:text-sm">
                <div className="p-3.5 bg-[#FAF6F0] rounded-xl border border-[#EAE1D3]">
                  <p className="font-bold text-[#3B1C47]">Essential Storage (Always Active)</p>
                  <p className="text-[#5F4E64] text-xs">Stores your cookie consent choice (<code className="bg-white px-1 py-0.5 rounded">minis_kitchen_cookie_consent</code>) so you do not see the banner on every page visit.</p>
                </div>
                <div className="p-3.5 bg-[#FAF6F0] rounded-xl border border-[#EAE1D3]">
                  <p className="font-bold text-[#3B1C47]">Third-Party Media & Analytics (Optional)</p>
                  <p className="text-[#5F4E64] text-xs">When enabled, allows display of embedded Instagram feed previews and WhatsApp quick chat links.</p>
                </div>
              </div>
            </div>

            {/* Section 5: Data Security & Retention */}
            <div className="space-y-4 pt-6 border-t border-[#EAE1D3]">
              <div className="flex items-center gap-2.5 text-[#3B1C47]">
                <Lock className="w-5 h-5 text-[#E85D04]" />
                <h2 className="font-serif text-xl sm:text-2xl font-bold">
                  5. Data Security & Storage Duration
                </h2>
              </div>
              <p className="text-sm text-[#5F4E64] leading-relaxed">
                We do not sell, rent, or trade your personal data to third parties. Data provided for catering quotes or takeaway orders is retained only as long as necessary to complete your order and meet Belgian tax and invoicing regulations.
              </p>
            </div>

            {/* Section 6: User Rights */}
            <div className="space-y-4 pt-6 border-t border-[#EAE1D3]">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#3B1C47]">
                6. Your Rights Under EU GDPR
              </h2>
              <p className="text-sm text-[#5F4E64] leading-relaxed">
                As a resident of the European Union, you hold the following data protection rights:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                <div className="p-3 bg-purple-50 rounded-xl text-[#3B1C47] border border-purple-100">
                  <strong>Right to Access:</strong> Request a copy of the personal data we hold about you.
                </div>
                <div className="p-3 bg-purple-50 rounded-xl text-[#3B1C47] border border-purple-100">
                  <strong>Right to Rectification:</strong> Request correction of inaccurate or incomplete information.
                </div>
                <div className="p-3 bg-purple-50 rounded-xl text-[#3B1C47] border border-purple-100">
                  <strong>Right to Erasure:</strong> Request deletion of your personal data (&quot;Right to be Forgotten&quot;).
                </div>
                <div className="p-3 bg-purple-50 rounded-xl text-[#3B1C47] border border-purple-100">
                  <strong>Right to Object:</strong> Object to processing of your data at any time.
                </div>
              </div>
            </div>

            {/* Section 7: Contact & Rights Request */}
            <div className="space-y-4 pt-6 border-t border-[#EAE1D3]">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#3B1C47]">
                7. How to Contact Us for Privacy Concerns
              </h2>
              <p className="text-sm text-[#5F4E64] leading-relaxed">
                If you have questions about this Privacy Policy or wish to exercise your GDPR rights, please reach out directly:
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <a
                  href={`mailto:${CONTACT_INFO.email}?subject=GDPR Privacy Inquiry - Mini's Kitchen`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#E85D04] hover:bg-[#D05000] text-white font-bold text-sm shadow-sm transition-all"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email Privacy Contact</span>
                </a>

                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm shadow-sm transition-all"
                >
                  <Phone className="w-4 h-4" />
                  <span>Direct WhatsApp Query</span>
                </a>
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
