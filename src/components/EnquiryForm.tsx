'use client';

import React, { useState } from 'react';
import { Mail, Phone, Calendar, Users, MapPin, Send, CheckCircle2, MessageCircle, AlertCircle } from 'lucide-react';
import { CONTACT_INFO } from '@/data/services';

interface EnquiryFormProps {
  defaultServiceType?: 'takeaway' | 'catering' | 'party-orders' | 'general';
  title?: string;
  subtitle?: string;
}

export const EnquiryForm: React.FC<EnquiryFormProps> = ({
  defaultServiceType = 'general',
  title = "Send Us an Enquiry",
  subtitle = "Have questions about takeaway, party orders, or catering in Belgium? Fill out the details below to reach out directly to Mini's Kitchen."
}) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    serviceType: defaultServiceType,
    eventDate: '',
    guestCount: '',
    location: '',
    notes: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const generateMailtoSubject = () => {
    const serviceName = formData.serviceType.toUpperCase();
    return encodeURIComponent(`Mini's Kitchen Enquiry [${serviceName}] - ${formData.name}`);
  };

  const generateMailtoBody = () => {
    const bodyText = `
Hello Mini's Kitchen Team,

I would like to make an enquiry regarding your food services in Belgium:

Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
Service Type: ${formData.serviceType}
${formData.eventDate ? `Event Date: ${formData.eventDate}\n` : ''}${formData.guestCount ? `Expected Guests: ${formData.guestCount}\n` : ''}${formData.location ? `Location / Area: ${formData.location}\n` : ''}
Special Requests / Details:
${formData.notes || 'N/A'}

Thank you!
    `.trim();

    return encodeURIComponent(bodyText);
  };

  const generateWhatsAppMessage = () => {
    const text = `Hi Mini's Kitchen! I would like to make an enquiry:
*Name:* ${formData.name}
*Phone:* ${formData.phone}
*Email:* ${formData.email}
*Service:* ${formData.serviceType}
${formData.eventDate ? `*Date:* ${formData.eventDate}\n` : ''}${formData.guestCount ? `*Guests:* ${formData.guestCount}\n` : ''}${formData.location ? `*Location:* ${formData.location}\n` : ''}
*Notes:* ${formData.notes || 'None'}`;

    return encodeURIComponent(text);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || (!formData.phone && !formData.email)) {
      setErrorMsg('Please provide your name and at least a phone number or email address.');
      return;
    }

    setErrorMsg('');
    setIsSubmitted(true);

    // Trigger mailto email action automatically
    const mailtoUrl = `mailto:${CONTACT_INFO.email}?subject=${generateMailtoSubject()}&body=${generateMailtoBody()}`;
    window.location.href = mailtoUrl;
  };

  return (
    <div id="enquiry-form" className="bg-white rounded-2xl p-6 sm:p-10 border border-[#EAE1D3] shadow-lg">
      
      {/* Header */}
      <div className="mb-8">
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#3B1C47]">
          {title}
        </h3>
        <p className="text-sm sm:text-base text-[#5F4E64] mt-2">
          {subtitle}
        </p>
      </div>

      {isSubmitted ? (
        <div className="bg-[#FAF6F0] p-6 sm:p-8 rounded-xl border border-[#E85D04]/30 space-y-5 animate-in fade-in duration-300">
          <div className="flex items-center gap-3 text-[#15803D]">
            <CheckCircle2 className="w-7 h-7 shrink-0" />
            <h4 className="font-serif text-xl font-bold text-[#3B1C47]">
              Enquiry Prepared Successfully!
            </h4>
          </div>

          <p className="text-sm text-[#5F4E64] leading-relaxed">
            Your default email application should open automatically to send your enquiry to{' '}
            <strong className="text-[#3B1C47]">{CONTACT_INFO.email}</strong>.
          </p>

          <div className="pt-3 flex flex-col sm:flex-row gap-3">
            <a
              href={`mailto:${CONTACT_INFO.email}?subject=${generateMailtoSubject()}&body=${generateMailtoBody()}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#E85D04] text-white font-bold text-sm shadow-sm hover:bg-[#D05000] transition-colors"
            >
              <Mail className="w-4 h-4" />
              Re-open Email App
            </a>

            <a
              href={`https://wa.me/32465613632?text=${generateWhatsAppMessage()}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#25D366] text-white font-bold text-sm shadow-sm hover:bg-[#20bd5a] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Send Direct via WhatsApp
            </a>
          </div>

          <button
            onClick={() => setIsSubmitted(false)}
            className="text-xs text-[#5F4E64] underline pt-2 block"
          >
            Submit another enquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {errorMsg && (
            <div className="p-3 bg-red-50 text-red-700 text-xs rounded-lg border border-red-200 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Form Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            
            {/* Service Type Selection */}
            <div className="sm:col-span-2">
              <label htmlFor="serviceType" className="block text-xs font-bold text-[#3B1C47] uppercase tracking-wider mb-2">
                Service Required *
              </label>
              <select
                id="serviceType"
                name="serviceType"
                value={formData.serviceType}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-[#EAE1D3] bg-[#FAF6F0] text-[#3B1C47] font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E85D04] transition-colors"
                required
              >
                <option value="catering">Event Catering (Festivals, Gatherings, Corporate)</option>
                <option value="party-orders">Party Orders (Birthdays, Pujas, Private Events)</option>
                <option value="takeaway">Takeaway Food Pick-up</option>
                <option value="general">General Inquiry</option>
              </select>
            </div>

            {/* Full Name */}
            <div>
              <label htmlFor="name" className="block text-xs font-bold text-[#3B1C47] uppercase tracking-wider mb-2">
                Your Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Anish Sharma"
                className="w-full px-4 py-3 rounded-xl border border-[#EAE1D3] bg-[#FAF6F0] text-[#3B1C47] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E85D04] transition-colors text-sm"
                required
              />
            </div>

            {/* Phone Number */}
            <div>
              <label htmlFor="phone" className="block text-xs font-bold text-[#3B1C47] uppercase tracking-wider mb-2">
                Phone / WhatsApp *
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+32 XXX XX XX XX"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#EAE1D3] bg-[#FAF6F0] text-[#3B1C47] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E85D04] transition-colors text-sm"
                  required
                />
              </div>
            </div>

            {/* Email Address */}
            <div>
              <label htmlFor="email" className="block text-xs font-bold text-[#3B1C47] uppercase tracking-wider mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.name@example.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#EAE1D3] bg-[#FAF6F0] text-[#3B1C47] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E85D04] transition-colors text-sm"
                />
              </div>
            </div>

            {/* Location in Belgium */}
            <div>
              <label htmlFor="location" className="block text-xs font-bold text-[#3B1C47] uppercase tracking-wider mb-2">
                Location in Belgium
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g. Brussels / Antwerp / Kortenberg"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#EAE1D3] bg-[#FAF6F0] text-[#3B1C47] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E85D04] transition-colors text-sm"
                />
              </div>
            </div>

            {/* Event Date (if applicable) */}
            <div>
              <label htmlFor="eventDate" className="block text-xs font-bold text-[#3B1C47] uppercase tracking-wider mb-2">
                Event / Order Date
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                <input
                  type="date"
                  id="eventDate"
                  name="eventDate"
                  value={formData.eventDate}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#EAE1D3] bg-[#FAF6F0] text-[#3B1C47] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E85D04] transition-colors text-sm"
                />
              </div>
            </div>

            {/* Number of Guests */}
            <div>
              <label htmlFor="guestCount" className="block text-xs font-bold text-[#3B1C47] uppercase tracking-wider mb-2">
                Estimated Guests / Portions (Min. 10)
              </label>
              <div className="relative">
                <Users className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  id="guestCount"
                  name="guestCount"
                  value={formData.guestCount}
                  onChange={handleChange}
                  placeholder="e.g. 10+ guests (Min. 10 per order)"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#EAE1D3] bg-[#FAF6F0] text-[#3B1C47] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E85D04] transition-colors text-sm"
                />
              </div>
            </div>

            {/* Special Requests / Notes */}
            <div className="sm:col-span-2">
              <label htmlFor="notes" className="block text-xs font-bold text-[#3B1C47] uppercase tracking-wider mb-2">
                Food Requirements & Special Requests
              </label>
              <textarea
                id="notes"
                name="notes"
                rows={4}
                value={formData.notes}
                onChange={handleChange}
                placeholder="Tell us about your preferred dishes (e.g. Biryani, Butter Chicken, Veg platters), spice levels, or dietary requirements..."
                className="w-full p-4 rounded-xl border border-[#EAE1D3] bg-[#FAF6F0] text-[#3B1C47] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E85D04] transition-colors text-sm"
              ></textarea>
            </div>

          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-[#E85D04] hover:bg-[#D05000] text-white font-bold text-sm shadow-md transition-all duration-200"
            >
              <Send className="w-4 h-4" />
              <span>Submit Enquiry via Email</span>
            </button>

            <span className="text-xs text-gray-400 hidden sm:inline">or</span>

            <a
              href={`https://wa.me/32465613632?text=${generateWhatsAppMessage()}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm shadow-md transition-all duration-200"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Quick WhatsApp Enquiry</span>
            </a>
          </div>

          <p className="text-[11px] text-gray-500">
            Enquiries are directly routed to <strong>{CONTACT_INFO.email}</strong> & <strong>{CONTACT_INFO.phone}</strong>. No account creation needed.
          </p>

        </form>
      )}

    </div>
  );
};
