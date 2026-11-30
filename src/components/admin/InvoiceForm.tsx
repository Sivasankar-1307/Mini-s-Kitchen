'use client';

import React, { useState, useEffect } from 'react';
import { Invoice, InvoiceItem } from '@/lib/types';
import { calculateInvoiceTotals, resolveInvoiceDiscount } from '@/lib/invoiceCalculations';
import { generateNextInvoiceNumber } from '@/lib/invoiceService';
import { InvoicePreview } from './InvoicePreview';
import { generateInvoicePDF, printInvoice } from '@/lib/pdfGenerator';
import { Plus, Trash2, Save, Download, Printer, ArrowLeft, Eye } from 'lucide-react';
import Link from 'next/link';

interface InvoiceFormProps {
  initialInvoice?: Invoice;
  isEditing?: boolean;
  onSave: (invoice: Omit<Invoice, 'id'> | Invoice, items: InvoiceItem[]) => Promise<void>;
}

export const InvoiceForm: React.FC<InvoiceFormProps> = ({
  initialInvoice,
  isEditing = false,
  onSave,
}) => {
  const todayStr = new Date().toISOString().split('T')[0];
  
  // Set default due date +10 days
  const defaultDueDate = new Date();
  defaultDueDate.setDate(defaultDueDate.getDate() + 10);
  const defaultDueDateStr = defaultDueDate.toISOString().split('T')[0];

  const [invoiceNumber, setInvoiceNumber] = useState<string>(initialInvoice?.invoice_number || '');
  const [customerName, setCustomerName] = useState<string>(initialInvoice?.customer_name || '');
  const [companyName, setCompanyName] = useState<string>(initialInvoice?.company_name || '');
  const [customerAddress, setCustomerAddress] = useState<string>(initialInvoice?.customer_address || '');
  const [customerVatNumber, setCustomerVatNumber] = useState<string>(initialInvoice?.customer_vat_number || '');
  const [invoiceDate, setInvoiceDate] = useState<string>(initialInvoice?.invoice_date || todayStr);
  const [dueDate, setDueDate] = useState<string>(initialInvoice?.due_date || defaultDueDateStr);
  const [discountPercentage, setDiscountPercentage] = useState<number>(() =>
    initialInvoice ? resolveInvoiceDiscount(initialInvoice).discountPercentage : 0
  );
  const [vatPercentage, setVatPercentage] = useState<number>(initialInvoice?.vat_percentage ?? 6.0);
  const [status, setStatus] = useState<'paid' | 'unpaid' | 'pending'>(initialInvoice?.status || 'unpaid');

  const [items, setItems] = useState<InvoiceItem[]>(
    initialInvoice?.items && initialInvoice.items.length > 0
      ? initialInvoice.items
      : [{ description: '', quantity: 1, unit_price: 0, line_total: 0 }]
  );

  const [showPreview, setShowPreview] = useState<boolean>(true);
  const [mobileTab, setMobileTab] = useState<'form' | 'preview'>('form');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  // Auto-generate invoice number if creating new invoice
  useEffect(() => {
    if (!isEditing && !invoiceNumber) {
      generateNextInvoiceNumber().then((nextNum) => setInvoiceNumber(nextNum));
    }
  }, [isEditing, invoiceNumber]);

  // Handle line total changes & item update
  const handleItemChange = (index: number, field: keyof InvoiceItem, value: string | number) => {
    const updated = [...items];
    const item = { ...updated[index] };

    if (field === 'quantity') {
      item.quantity = Math.max(0, Number(value) || 0);
      item.line_total = Number((item.quantity * item.unit_price).toFixed(2));
    } else if (field === 'unit_price') {
      item.unit_price = Math.max(0, Number(value) || 0);
      item.line_total = Number((item.quantity * item.unit_price).toFixed(2));
    } else if (field === 'description') {
      item.description = String(value);
    }

    updated[index] = item;
    setItems(updated);
  };

  const addItem = () => {
    setItems([...items, { description: '', quantity: 1, unit_price: 0, line_total: 0 }]);
  };

  const removeItem = (index: number) => {
    if (items.length <= 1) return;
    setItems(items.filter((_, i) => i !== index));
  };

  // Instant Automatic Calculations
  const {
    originalTotal,
    discountAmount,
    subtotal,
    vatAmount,
    total,
  } = calculateInvoiceTotals(items, discountPercentage, vatPercentage);

  // Current state synthesized into preview object
  const currentInvoiceData: Invoice = {
    id: initialInvoice?.id || 'preview-temp-id',
    invoice_number: invoiceNumber || '2026001',
    customer_name: customerName,
    company_name: companyName,
    customer_address: customerAddress,
    customer_vat_number: customerVatNumber,
    invoice_date: invoiceDate,
    due_date: dueDate,
    discount_percentage: discountPercentage,
    discount_amount: discountAmount,
    vat_percentage: vatPercentage,
    subtotal,
    vat_amount: vatAmount,
    total,
    status,
    items,
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerAddress) {
      setError('Please fill in Customer Name and Customer Address.');
      return;
    }
    if (items.some((it) => !it.description)) {
      setError('Please provide a description for all line items.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      await onSave(currentInvoiceData, items);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to save invoice';
      setError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Bar Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 sm:p-6 rounded-2xl border border-[#EAE1D3] shadow-xs">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/invoices"
            className="p-2 rounded-xl text-[#3B1C47] hover:bg-[#FAF6F0] border border-[#EAE1D3] transition-colors"
            aria-label="Back to invoices"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="font-serif text-xl sm:text-2xl font-bold text-[#3B1C47]">
              {isEditing ? `Edit Invoice #${invoiceNumber}` : 'Create New Invoice'}
            </h1>
            <p className="text-xs text-[#5F4E64]">
              {isEditing ? 'Update invoice details and calculations' : 'Generate business invoice for customer'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowPreview(!showPreview)}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#EAE1D3] text-[#3B1C47] font-bold text-xs hover:bg-[#FAF6F0] transition-colors"
          >
            <Eye className="w-4 h-4 text-[#E85D04]" />
            <span>{showPreview ? 'Hide Live Preview' : 'Show Live Preview'}</span>
          </button>

          <button
            type="button"
            onClick={() => printInvoice()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#EAE1D3] text-[#3B1C47] font-bold text-xs hover:bg-[#FAF6F0] transition-colors"
          >
            <Printer className="w-4 h-4 text-purple-700" />
            <span className="hidden sm:inline">Print</span>
          </button>

          <button
            type="button"
            onClick={() => generateInvoicePDF('invoice-preview', `Invoice_${invoiceNumber}`)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-purple-900 text-white font-bold text-xs hover:bg-purple-950 transition-colors shadow-xs"
          >
            <Download className="w-4 h-4 text-[#E85D04]" />
            <span>Download PDF</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold">
          {error}
        </div>
      )}

      {/* Mobile Tab Switcher */}
      <div className="flex lg:hidden bg-white p-1 rounded-2xl border border-[#EAE1D3] shadow-xs">
        <button
          type="button"
          onClick={() => setMobileTab('form')}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-all ${
            mobileTab === 'form'
              ? 'bg-[#3B1C47] text-white shadow-xs'
              : 'text-[#5F4E64] hover:text-[#3B1C47]'
          }`}
        >
          1. Edit Invoice Details
        </button>
        <button
          type="button"
          onClick={() => setMobileTab('preview')}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-all ${
            mobileTab === 'preview'
              ? 'bg-[#E85D04] text-white shadow-xs'
              : 'text-[#5F4E64] hover:text-[#3B1C47]'
          }`}
        >
          2. Live Preview
        </button>
      </div>

      {/* Main Grid: Form Left, Preview Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Editable Form */}
        <form
          onSubmit={handleSubmit}
          className={`${showPreview ? 'lg:col-span-6' : 'lg:col-span-12'} space-y-6 ${
            mobileTab === 'form' ? 'block' : 'hidden lg:block'
          }`}
        >
          
          {/* Customer Information */}
          <div className="bg-white p-6 rounded-2xl border border-[#EAE1D3] shadow-xs space-y-4">
            <h3 className="font-serif text-lg font-bold text-[#3B1C47] border-b border-[#EAE1D3] pb-2">
              Customer Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#3B1C47] uppercase tracking-wider mb-1">
                  Customer Name *
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Sakthivel Settipatty Muthusamy"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE1D3] text-xs font-medium focus:outline-none focus:border-[#E85D04]"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3B1C47] uppercase tracking-wider mb-1">
                  Company Name (Optional)
                </label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Comrs Consulting Services"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE1D3] text-xs font-medium focus:outline-none focus:border-[#E85D04]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3B1C47] uppercase tracking-wider mb-1">
                  Customer VAT Number (Optional)
                </label>
                <input
                  type="text"
                  value={customerVatNumber}
                  onChange={(e) => setCustomerVatNumber(e.target.value)}
                  placeholder="e.g. BE 0802.699.546"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE1D3] text-xs font-medium focus:outline-none focus:border-[#E85D04]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#3B1C47] uppercase tracking-wider mb-1">
                  Customer Address *
                </label>
                <textarea
                  rows={3}
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  placeholder="e.g. Luitenant Lippenslaan 44&#10;PB 101 2140, Antwerpen"
                  className="w-full p-3.5 rounded-xl border border-[#EAE1D3] text-xs font-medium focus:outline-none focus:border-[#E85D04]"
                  required
                />
              </div>
            </div>
          </div>

          {/* Invoice Information */}
          <div className="bg-white p-6 rounded-2xl border border-[#EAE1D3] shadow-xs space-y-4">
            <h3 className="font-serif text-lg font-bold text-[#3B1C47] border-b border-[#EAE1D3] pb-2">
              Invoice Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#3B1C47] uppercase tracking-wider mb-1">
                  Invoice Number *
                </label>
                <input
                  type="text"
                  value={invoiceNumber}
                  onChange={(e) => setInvoiceNumber(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE1D3] text-xs font-bold text-[#3B1C47] focus:outline-none focus:border-[#E85D04]"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3B1C47] uppercase tracking-wider mb-1">
                  Invoice Date *
                </label>
                <input
                  type="date"
                  value={invoiceDate}
                  onChange={(e) => setInvoiceDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE1D3] text-xs font-medium focus:outline-none focus:border-[#E85D04]"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3B1C47] uppercase tracking-wider mb-1">
                  Due Date *
                </label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE1D3] text-xs font-medium focus:outline-none focus:border-[#E85D04]"
                  required
                />
              </div>
            </div>
          </div>

          {/* Line Items */}
          <div className="bg-white p-6 rounded-2xl border border-[#EAE1D3] shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-[#EAE1D3] pb-2">
              <h3 className="font-serif text-lg font-bold text-[#3B1C47]">
                Invoice Items
              </h3>
              <button
                type="button"
                onClick={addItem}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#E85D04]/10 text-[#E85D04] font-bold text-xs hover:bg-[#E85D04]/20 transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Add Item</span>
              </button>
            </div>

            <div className="space-y-3">
              {items.map((item, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-[#FAF6F0] border border-[#EAE1D3] space-y-2">
                  <div className="flex items-start gap-2">
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) => handleItemChange(idx, 'description', e.target.value)}
                      placeholder="e.g. Food delivered on 17-May-2026"
                      className="flex-1 px-3 py-2 bg-white rounded-lg border border-[#EAE1D3] text-xs font-medium focus:outline-none focus:border-[#E85D04]"
                      required
                    />

                    {items.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeItem(idx)}
                        className="p-2 text-gray-400 hover:text-red-600 rounded-lg hover:bg-white transition-colors shrink-0"
                        aria-label="Remove line item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <span className="text-[10px] font-bold text-[#5F4E64] uppercase block">Qty</span>
                      <input
                        type="number"
                        step="1"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => handleItemChange(idx, 'quantity', e.target.value)}
                        className="w-full px-2.5 py-1.5 bg-white rounded-lg border border-[#EAE1D3] font-bold text-[#3B1C47]"
                      />
                    </div>

                    <div>
                      <span className="text-[10px] font-bold text-[#5F4E64] uppercase block">Unit Price (€)</span>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        value={item.unit_price}
                        onChange={(e) => handleItemChange(idx, 'unit_price', e.target.value)}
                        className="w-full px-2.5 py-1.5 bg-white rounded-lg border border-[#EAE1D3] font-bold text-[#3B1C47]"
                      />
                    </div>

                    <div>
                      <span className="text-[10px] font-bold text-[#5F4E64] uppercase block">Line Total</span>
                      <div className="py-1.5 px-2.5 font-bold text-[#3B1C47] text-right bg-gray-100 rounded-lg border border-gray-200">
                        {item.line_total.toFixed(2)} €
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Calculations Box */}
            <div className="pt-4 border-t border-[#EAE1D3] space-y-2 text-xs">
              <div className="flex justify-between items-center font-medium text-[#5F4E64]">
                <span>Original Price:</span>
                <span>{originalTotal.toFixed(2)} €</span>
              </div>

              <div className="flex justify-between items-center gap-3">
                <div className="flex items-center gap-2">
                  <label htmlFor="invoice-discount-pct" className="font-bold text-[#3B1C47]">
                    Discount (%):
                  </label>
                  <input
                    id="invoice-discount-pct"
                    type="number"
                    step="0.1"
                    min="0"
                    max="100"
                    value={discountPercentage}
                    onChange={(e) =>
                      setDiscountPercentage(Math.min(100, Math.max(0, Number(e.target.value) || 0)))
                    }
                    className="w-16 px-2 py-1 bg-white border border-[#EAE1D3] rounded-lg font-bold text-[#3B1C47] text-xs text-center focus:outline-none focus:border-[#E85D04]"
                  />
                </div>
                <span className="font-bold text-[#15803D]">
                  -{discountAmount.toFixed(2)} €
                </span>
              </div>

              <div className="flex justify-between items-center font-bold text-[#3B1C47] pt-1 border-t border-dashed border-[#EAE1D3]">
                <span>Subtotal:</span>
                <span>{subtotal.toFixed(2)} €</span>
              </div>

              <div className="flex justify-between items-center gap-3">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#3B1C47]">VAT Rate (%):</span>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="100"
                    value={vatPercentage}
                    onChange={(e) => setVatPercentage(Number(e.target.value) || 0)}
                    className="w-16 px-2 py-1 bg-white border border-[#EAE1D3] rounded-lg font-bold text-[#3B1C47] text-xs text-center"
                  />
                </div>
                <span className="font-bold text-[#3B1C47]">VAT ({vatPercentage}%): {vatAmount.toFixed(2)} €</span>
              </div>

              <div className="flex justify-between items-center text-sm font-extrabold text-[#3B1C47] pt-2 border-t border-gray-200">
                <span>Total Amount:</span>
                <span className="text-base text-[#E85D04]">{total.toFixed(2)} €</span>
              </div>
            </div>
          </div>

          {/* Status Selection & Save Action */}
          <div className="bg-white p-6 rounded-2xl border border-[#EAE1D3] shadow-xs flex items-center justify-between gap-4">
            <div>
              <label className="block text-xs font-bold text-[#3B1C47] uppercase tracking-wider mb-1">
                Payment Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as 'paid' | 'unpaid' | 'pending')}
                className="px-3.5 py-2 rounded-xl border border-[#EAE1D3] text-xs font-bold text-[#3B1C47] focus:outline-none"
              >
                <option value="unpaid">Unpaid</option>
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-[#E85D04] hover:bg-[#D05000] text-white font-bold text-sm shadow-md transition-all disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{isSubmitting ? 'Saving...' : isEditing ? 'Update Invoice' : 'Save Invoice'}</span>
            </button>
          </div>

        </form>

        {/* Right Column: Live Invoice Preview */}
        {(showPreview || mobileTab === 'preview') && (
          <div className={`lg:col-span-6 space-y-3 sticky top-24 ${
            mobileTab === 'preview' ? 'block' : 'hidden lg:block'
          }`}>
            <div className="flex items-center justify-between px-2">
              <span className="text-xs font-bold text-[#3B1C47] uppercase tracking-wider">
                Live Document Preview
              </span>
              <span className="text-[11px] text-gray-400">
                Matches sample invoice layout
              </span>
            </div>

            <div className="border border-[#EAE1D3] rounded-2xl overflow-hidden bg-gray-100 p-2 shadow-inner max-h-[800px] overflow-y-auto">
              <InvoicePreview invoice={currentInvoiceData} id="invoice-preview" />
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
