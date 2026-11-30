'use client';

import React from 'react';
import Image from 'next/image';
import { Invoice } from '@/lib/types';
import { BUSINESS_INFO } from '@/lib/invoiceConstants';
import { resolveInvoiceDiscount } from '@/lib/invoiceCalculations';

interface InvoicePreviewProps {
  invoice: Invoice;
  id?: string;
}

export const formatEUR = (amount: number): string => {
  const num = Number(amount) || 0;
  return num.toLocaleString('de-DE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }) + ' €';
};

export const formatDateStr = (dateStr: string): string => {
  if (!dateStr) return '';
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    const day = d.getDate().toString().padStart(2, '0');
    const month = d.toLocaleString('en-US', { month: 'short' });
    const year = d.getFullYear();
    return `${day}-${month}-${year}`;
  } catch {
    return dateStr;
  }
};

export const InvoicePreview: React.FC<InvoicePreviewProps> = ({ invoice, id = 'invoice-preview' }) => {
  const items = invoice.items || [];
  const { originalTotal, discountPercentage, discountAmount } = resolveInvoiceDiscount(invoice);
  const hasDiscount = discountAmount > 0;
  
  // Create at least 5 rows for visual clean structure matching sample invoice
  const minRows = 5;
  const emptyRowsCount = Math.max(0, minRows - items.length);

  return (
    <div
      id={id}
      className="relative bg-white text-slate-800 p-10 font-sans w-[794px] shrink-0 mx-auto shadow-lg border border-slate-200 print:shadow-none print:border-none print:p-0 print:m-0 print:w-full overflow-hidden"
      style={{ minHeight: '1123px', backgroundColor: '#ffffff', color: '#1e293b' }}
    >
      {/* Centered Background Watermark Logo */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0">
        <div className="relative w-[480px] h-[480px] opacity-[0.10]">
          <Image
            src="/images/logo.jpg"
            alt="MINIs Kitchen Watermark"
            fill
            className="object-contain"
            unoptimized
          />
        </div>
      </div>

      {/* Main Invoice Content */}
      <div className="relative z-10">
      {/* Printable Invoice Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="relative w-28 h-28 shrink-0">
            <Image
              src="/images/logo.jpg"
              alt="MINIs Kitchen Logo"
              fill
              className="object-contain"
              unoptimized
            />
          </div>
        </div>

        <h1
          className="font-serif text-4xl font-black tracking-wider uppercase"
          style={{ color: '#3B1C47' }}
        >
          INVOICE
        </h1>
      </div>

      <hr className="border-t mb-8" style={{ borderColor: '#cbd5e1' }} />

      {/* Sender & Customer Details Grid */}
      <div className="grid grid-cols-2 gap-8 mb-8 text-sm">
        {/* Business Sender Info */}
        <div className="space-y-1 font-medium leading-tight" style={{ color: '#334155' }}>
          <p className="font-bold text-base" style={{ color: '#3B1C47' }}>{BUSINESS_INFO.name}</p>
          <p>{BUSINESS_INFO.addressLine1}</p>
          <p>{BUSINESS_INFO.addressLine2}</p>
          <p>{BUSINESS_INFO.vatNumber}</p>
          <p style={{ color: '#475569' }}>{BUSINESS_INFO.email}</p>
        </div>

        {/* Customer TO: Info */}
        <div className="space-y-4 text-left">
          <div className="flex flex-row items-start gap-2">
            <span
              className="font-bold uppercase tracking-wider text-xs shrink-0 w-12 pt-0.5"
              style={{ color: '#3B1C47' }}
            >
              TO:
            </span>
            <div className="space-y-1 leading-tight" style={{ color: '#1e293b' }}>
              <p className="font-bold text-base" style={{ color: '#3B1C47' }}>
                {invoice.customer_name || 'Customer Name'}
              </p>
              {invoice.company_name && (
                <p className="font-semibold" style={{ color: '#334155' }}>{invoice.company_name}</p>
              )}
              <div className="whitespace-pre-line text-sm" style={{ color: '#475569' }}>
                {invoice.customer_address || 'Customer Address'}
              </div>
              {invoice.customer_vat_number && (
                <p className="text-xs font-medium" style={{ color: '#475569' }}>
                  {invoice.customer_vat_number}
                </p>
              )}
            </div>
          </div>

          {/* Invoice Number & Date Block */}
          <div className="pt-4 border-t flex flex-col items-end gap-1" style={{ borderColor: '#f1f5f9' }}>
            <div className="flex items-center gap-4 text-sm font-bold" style={{ color: '#3B1C47' }}>
              <span className="uppercase tracking-wider text-xs" style={{ color: '#64748b' }}>INVOICE #:</span>
              <span className="text-base">{invoice.invoice_number}</span>
            </div>
            <div className="flex items-center gap-4 text-sm font-bold" style={{ color: '#3B1C47' }}>
              <span className="uppercase tracking-wider text-xs" style={{ color: '#64748b' }}>DATE:</span>
              <span className="text-base">{formatDateStr(invoice.invoice_date)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Center Tagline */}
      <div className="text-center my-6">
        <p className="italic font-serif text-sm" style={{ color: '#64748b' }}>
          {BUSINESS_INFO.tagline}
        </p>
      </div>

      {/* Items Table */}
      <div className="mb-8">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b-2 text-left" style={{ borderColor: '#cbd5e1' }}>
              <th className="py-3 px-3 font-bold text-xs uppercase tracking-wider" style={{ color: '#3B1C47' }}>
                DESCRIPTION
              </th>
              <th className="py-3 px-3 font-bold text-xs uppercase tracking-wider text-right w-36" style={{ color: '#3B1C47' }}>
                PRICE
              </th>
            </tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor: '#e2e8f0' }}>
            {items.map((item, idx) => (
              <tr key={idx} className="text-sm">
                <td className="py-3 px-3 font-medium" style={{ color: '#1e293b' }}>
                  {item.description}
                  {item.quantity > 1 && (
                    <span className="text-xs block font-normal" style={{ color: '#64748b' }}>
                      Quantity: {item.quantity} × {formatEUR(item.unit_price)}
                    </span>
                  )}
                </td>
                <td className="py-3 px-3 text-right font-bold whitespace-nowrap" style={{ color: '#1e293b' }}>
                  {formatEUR(item.line_total)}
                </td>
              </tr>
            ))}
            {/* Empty filler rows for structured layout */}
            {Array.from({ length: emptyRowsCount }).map((_, idx) => (
              <tr key={`empty-${idx}`} className="h-10">
                <td className="py-2 px-3 border-b" style={{ borderColor: '#f1f5f9' }}>&nbsp;</td>
                <td className="py-2 px-3 border-b" style={{ borderColor: '#f1f5f9' }}>&nbsp;</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Totals Summary Box */}
        <div className="flex justify-end pt-4">
          <div className="w-64 space-y-2 text-sm">
            {hasDiscount && (
              <>
                <div className="flex justify-between py-1 px-3 font-medium" style={{ color: '#475569' }}>
                  <span>ORIGINAL PRICE</span>
                  <span>{formatEUR(originalTotal)}</span>
                </div>
                <div className="flex justify-between py-1 px-3 font-bold" style={{ color: '#15803D' }}>
                  <span>DISCOUNT {discountPercentage}%</span>
                  <span>-{formatEUR(discountAmount)}</span>
                </div>
              </>
            )}

            <div className="flex justify-between py-1 px-3 font-bold" style={{ color: '#3B1C47' }}>
              <span>SUB TOTAL</span>
              <span>{formatEUR(invoice.subtotal)}</span>
            </div>

            <div className="flex justify-between py-1 px-3 font-bold rounded-md" style={{ color: '#3B1C47', backgroundColor: '#f8fafc' }}>
              <span>VAT {invoice.vat_percentage.toFixed(1)}%</span>
              <span>{formatEUR(invoice.vat_amount)}</span>
            </div>

            <div className="flex justify-between py-2 px-3 font-extrabold text-base border rounded-md" style={{ color: '#3B1C47', backgroundColor: '#f1f5f9', borderColor: '#cbd5e1' }}>
              <span>TOTAL</span>
              <span>{formatEUR(invoice.total)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Instruction Banner */}
      <div className="text-center my-8 space-y-1">
        <p className="text-xs font-bold uppercase tracking-wider" style={{ color: '#3B1C47' }}>
          {BUSINESS_INFO.paymentInstruction}
        </p>
        <p className="text-xs font-medium" style={{ color: '#64748b' }}>
          {BUSINESS_INFO.thankYouMessage}
        </p>
      </div>

      {/* Teal/Green Payment Info Table Band */}
      <div className="border rounded-xl p-4 mb-8" style={{ backgroundColor: '#E6F4F1', borderColor: '#B3E0D8' }}>
        <div className="grid grid-cols-3 gap-4 text-xs">
          <div>
            <span className="font-bold uppercase block tracking-wider mb-1" style={{ color: '#1A5C52' }}>
              IBAN
            </span>
            <span className="font-bold text-sm break-all" style={{ color: '#1e293b' }}>
              {BUSINESS_INFO.iban}
            </span>
          </div>

          <div>
            <span className="font-bold uppercase block tracking-wider mb-1" style={{ color: '#1A5C52' }}>
              NAME
            </span>
            <span className="font-bold text-sm" style={{ color: '#1e293b' }}>
              {BUSINESS_INFO.accountName}
            </span>
          </div>

          <div>
            <span className="font-bold uppercase block tracking-wider mb-1" style={{ color: '#1A5C52' }}>
              DUE DATE
            </span>
            <span className="font-bold text-sm" style={{ color: '#1e293b' }}>
              {formatDateStr(invoice.due_date)}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Footer Line */}
      <div className="border-t pt-4 text-center" style={{ borderColor: '#e2e8f0' }}>
        <p className="text-[11px] font-bold tracking-wider uppercase" style={{ color: '#64748b' }}>
          {BUSINESS_INFO.name} | {BUSINESS_INFO.addressLine1} | {BUSINESS_INFO.addressLine2} | PHONE: {BUSINESS_INFO.phone}
        </p>
      </div>
      </div>
    </div>
  );
};
