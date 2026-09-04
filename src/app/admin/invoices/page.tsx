'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { getInvoices, deleteInvoice } from '@/lib/invoiceService';
import { Invoice } from '@/lib/types';
import { formatEUR, formatDateStr } from '@/components/admin/InvoicePreview';
import { generateInvoicePDF } from '@/lib/pdfGenerator';
import { InvoicePreview } from '@/components/admin/InvoicePreview';
import { PlusCircle, Eye, Edit, Trash2, Download, Search, AlertTriangle, X } from 'lucide-react';

export default function InvoiceHistoryPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [invoiceToDelete, setInvoiceToDelete] = useState<Invoice | null>(null);
  const [pdfGeneratingId, setPdfGeneratingId] = useState<string | null>(null);
  const [tempPreviewInvoice, setTempPreviewInvoice] = useState<Invoice | null>(null);

  const loadInvoices = async () => {
    setLoading(true);
    try {
      const data = await getInvoices();
      setInvoices(data);
    } catch (e) {
      console.error('Failed to load invoices', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInvoices();
  }, []);

  const handleDeleteConfirm = async () => {
    if (!invoiceToDelete) return;
    try {
      await deleteInvoice(invoiceToDelete.id);
      setInvoices((prev) => prev.filter((inv) => inv.id !== invoiceToDelete.id));
      setInvoiceToDelete(null);
    } catch (e) {
      console.error('Failed to delete invoice', e);
    }
  };

  const handleDownloadPDF = async (inv: Invoice) => {
    setPdfGeneratingId(inv.id);
    setTempPreviewInvoice(inv);
    
    // Allow DOM to render hidden preview element
    setTimeout(async () => {
      await generateInvoicePDF(`temp-pdf-preview-${inv.id}`, `Invoice_${inv.invoice_number}`);
      setPdfGeneratingId(null);
      setTempPreviewInvoice(null);
    }, 150);
  };

  const filteredInvoices = invoices.filter(
    (inv) =>
      inv.invoice_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inv.customer_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (inv.company_name && inv.company_name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-[#EAE1D3] shadow-xs">
          <div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#3B1C47]">
              Invoice History
            </h1>
            <p className="text-xs text-[#5F4E64] mt-1">
              Manage, edit, download, or delete all generated invoices
            </p>
          </div>

          <Link
            href="/admin/invoices/create"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E85D04] hover:bg-[#D05000] text-white font-bold text-xs shadow-md transition-all shrink-0"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Create New Invoice</span>
          </Link>
        </div>

        {/* Search Bar */}
        <div className="bg-white p-4 rounded-2xl border border-[#EAE1D3] shadow-xs">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by invoice number, customer, or company..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#EAE1D3] text-xs font-medium text-[#3B1C47] focus:outline-none focus:border-[#E85D04]"
            />
          </div>
        </div>

        {/* Invoices Data Table */}
        <div className="bg-white rounded-3xl border border-[#EAE1D3] shadow-md overflow-hidden">
          {loading ? (
            <p className="text-xs text-[#5F4E64] py-12 text-center">Loading invoices database...</p>
          ) : filteredInvoices.length === 0 ? (
            <div className="text-center py-16 px-4 space-y-3">
              <p className="text-base font-bold text-[#3B1C47]">
                {searchQuery ? 'No invoices match your search.' : 'No invoices created yet.'}
              </p>
              {!searchQuery && (
                <Link
                  href="/admin/invoices/create"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#E85D04] text-white font-bold text-xs shadow-sm"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Create First Invoice</span>
                </Link>
              )}
            </div>
          ) : (
            <>
              {/* Mobile Invoice Card View */}
              <div className="block lg:hidden divide-y divide-[#EAE1D3]">
                {filteredInvoices.map((inv) => (
                  <div key={inv.id} className="p-4 sm:p-6 space-y-3 hover:bg-[#FAF6F0]/60 transition-colors">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="font-bold text-[#3B1C47] text-base block">
                          #{inv.invoice_number}
                        </span>
                        <span className="text-xs text-slate-500 block">
                          Date: {formatDateStr(inv.invoice_date)}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="font-extrabold text-sm text-[#3B1C47] block">
                          {formatEUR(inv.total)}
                        </span>
                        <span className="text-[10px] text-slate-500 block">
                          Subtotal: {formatEUR(inv.subtotal)}
                        </span>
                      </div>
                    </div>

                    <div className="bg-[#FAF6F0] p-3 rounded-xl border border-[#EAE1D3] space-y-1">
                      <span className="text-xs font-bold text-slate-800 block">
                        {inv.customer_name}
                      </span>
                      {inv.company_name && (
                        <span className="text-[11px] text-slate-600 block">
                          {inv.company_name}
                        </span>
                      )}
                      <span className="text-[10px] text-slate-500 block">
                        Due Date: {formatDateStr(inv.due_date)}
                      </span>
                    </div>

                    {/* Touch Action Buttons */}
                    <div className="pt-2 flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/invoices/${inv.id}`}
                        className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-purple-50 text-[#3B1C47] font-bold text-xs hover:bg-purple-100 transition-colors border border-purple-200"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View</span>
                      </Link>

                      <Link
                        href={`/admin/invoices/${inv.id}/edit`}
                        className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-orange-50 text-[#E85D04] font-bold text-xs hover:bg-orange-100 transition-colors border border-orange-200"
                      >
                        <Edit className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </Link>

                      <button
                        onClick={() => handleDownloadPDF(inv)}
                        disabled={pdfGeneratingId === inv.id}
                        className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-blue-50 text-blue-700 font-bold text-xs hover:bg-blue-100 transition-colors border border-blue-200 disabled:opacity-50"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>PDF</span>
                      </button>

                      <button
                        onClick={() => setInvoiceToDelete(inv)}
                        className="p-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 transition-colors border border-red-200"
                        title="Delete Invoice"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop Invoice Table View */}
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#FAF6F0] border-b border-[#EAE1D3] text-xs font-bold text-[#3B1C47] uppercase tracking-wider">
                      <th className="py-4 px-4">Invoice #</th>
                      <th className="py-4 px-4">Customer</th>
                      <th className="py-4 px-4">Date</th>
                      <th className="py-4 px-4">Due Date</th>
                      <th className="py-4 px-4">Subtotal</th>
                      <th className="py-4 px-4">VAT</th>
                      <th className="py-4 px-4">Total</th>
                      <th className="py-4 px-4 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EAE1D3] text-xs">
                    {filteredInvoices.map((inv) => (
                      <tr key={inv.id} className="hover:bg-[#FAF6F0]/60 transition-colors">
                        <td className="py-4 px-4 font-bold text-[#3B1C47] whitespace-nowrap">
                          {inv.invoice_number}
                        </td>

                        <td className="py-4 px-4">
                          <span className="font-bold text-slate-800 block">{inv.customer_name}</span>
                          {inv.company_name && (
                            <span className="text-[11px] text-slate-500 block">{inv.company_name}</span>
                          )}
                        </td>

                        <td className="py-4 px-4 whitespace-nowrap text-slate-600">
                          {formatDateStr(inv.invoice_date)}
                        </td>

                        <td className="py-4 px-4 whitespace-nowrap text-slate-600">
                          {formatDateStr(inv.due_date)}
                        </td>

                        <td className="py-4 px-4 whitespace-nowrap font-medium text-slate-700">
                          {formatEUR(inv.subtotal)}
                        </td>

                        <td className="py-4 px-4 whitespace-nowrap text-slate-600">
                          {formatEUR(inv.vat_amount)} ({inv.vat_percentage}%)
                        </td>

                        <td className="py-4 px-4 whitespace-nowrap font-extrabold text-[#3B1C47]">
                          {formatEUR(inv.total)}
                        </td>

                        <td className="py-4 px-4 text-center whitespace-nowrap">
                          <div className="flex items-center justify-center gap-1.5">
                            <Link
                              href={`/admin/invoices/${inv.id}`}
                              className="p-2 rounded-lg bg-purple-50 text-[#3B1C47] hover:bg-purple-100 transition-colors"
                              title="View Invoice"
                            >
                              <Eye className="w-4 h-4" />
                            </Link>

                            <Link
                              href={`/admin/invoices/${inv.id}/edit`}
                              className="p-2 rounded-lg bg-orange-50 text-[#E85D04] hover:bg-orange-100 transition-colors"
                              title="Edit Invoice"
                            >
                              <Edit className="w-4 h-4" />
                            </Link>

                            <button
                              onClick={() => handleDownloadPDF(inv)}
                              disabled={pdfGeneratingId === inv.id}
                              className="p-2 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors disabled:opacity-50"
                              title="Download PDF"
                            >
                              <Download className="w-4 h-4" />
                            </button>

                            <button
                              onClick={() => setInvoiceToDelete(inv)}
                              className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                              title="Delete Invoice"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>

      </div>

      {/* Delete Confirmation Modal */}
      {invoiceToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-5 border border-[#EAE1D3] relative">
            <button
              onClick={() => setInvoiceToDelete(null)}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 text-red-600">
              <div className="p-3 bg-red-100 rounded-2xl">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#3B1C47]">
                Delete Invoice?
              </h3>
            </div>

            <p className="text-xs sm:text-sm text-[#5F4E64] leading-relaxed">
              Are you sure you want to delete invoice <strong className="text-[#3B1C47]">#{invoiceToDelete.invoice_number}</strong> for <strong className="text-[#3B1C47]">{invoiceToDelete.customer_name}</strong>? This action cannot be undone.
            </p>

            <div className="pt-3 flex items-center justify-end gap-3">
              <button
                onClick={() => setInvoiceToDelete(null)}
                className="px-5 py-2.5 rounded-xl border border-gray-300 text-gray-700 font-bold text-xs hover:bg-gray-100 transition-colors"
              >
                Cancel
              </button>

              <button
                onClick={handleDeleteConfirm}
                className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-md transition-colors"
              >
                Delete Invoice
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hidden DOM element for off-screen PDF capture */}
      {tempPreviewInvoice && (
        <div className="fixed -left-[9999px] -top-[9999px]">
          <InvoicePreview invoice={tempPreviewInvoice} id={`temp-pdf-preview-${tempPreviewInvoice.id}`} />
        </div>
      )}
    </AdminLayout>
  );
}
