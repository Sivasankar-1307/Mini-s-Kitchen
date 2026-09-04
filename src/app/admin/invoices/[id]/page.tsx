'use client';

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { getInvoiceById, deleteInvoice } from '@/lib/invoiceService';
import { Invoice } from '@/lib/types';
import { InvoicePreview } from '@/components/admin/InvoicePreview';
import { generateInvoicePDF, printInvoice } from '@/lib/pdfGenerator';
import { ArrowLeft, Edit, Download, Printer, Trash2, AlertTriangle, X } from 'lucide-react';

interface PageParams {
  params: Promise<{ id: string }>;
}

export default function ViewInvoicePage({ params }: PageParams) {
  const resolvedParams = use(params);
  const invoiceId = resolvedParams.id;
  const router = useRouter();

  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);

  useEffect(() => {
    async function fetchInvoice() {
      setLoading(true);
      try {
        const data = await getInvoiceById(invoiceId);
        setInvoice(data);
      } catch (e) {
        console.error('Failed to load invoice', e);
      } finally {
        setLoading(false);
      }
    }
    fetchInvoice();
  }, [invoiceId]);

  const handleDelete = async () => {
    if (!invoice) return;
    try {
      await deleteInvoice(invoice.id);
      router.push('/admin/invoices');
    } catch (e) {
      console.error('Delete invoice failed', e);
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="py-20 text-center space-y-3">
          <div className="w-10 h-10 border-4 border-[#E85D04] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-bold text-[#3B1C47] uppercase tracking-wider">
            Loading Invoice Details...
          </p>
        </div>
      </AdminLayout>
    );
  }

  if (!invoice) {
    return (
      <AdminLayout>
        <div className="bg-white rounded-3xl p-12 border border-[#EAE1D3] text-center space-y-4 max-w-md mx-auto my-12">
          <h2 className="font-serif text-2xl font-bold text-[#3B1C47]">Invoice Not Found</h2>
          <p className="text-xs text-[#5F4E64]">
            The invoice you are trying to view does not exist or has been removed.
          </p>
          <Link
            href="/admin/invoices"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#3B1C47] text-white font-bold text-xs shadow-xs"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Invoices</span>
          </Link>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        
        {/* Top Control Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 sm:p-6 rounded-3xl border border-[#EAE1D3] shadow-xs">
          <div className="flex items-center gap-3">
            <Link
              href="/admin/invoices"
              className="p-2 rounded-xl text-[#3B1C47] hover:bg-[#FAF6F0] border border-[#EAE1D3] transition-colors"
              aria-label="Back to invoice history"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="font-serif text-xl sm:text-2xl font-bold text-[#3B1C47]">
                Invoice #{invoice.invoice_number}
              </h1>
              <p className="text-xs text-[#5F4E64]">
                Customer: {invoice.customer_name}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/admin/invoices/${invoice.id}/edit`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange-50 text-[#E85D04] font-bold text-xs hover:bg-orange-100 transition-colors border border-orange-200"
            >
              <Edit className="w-4 h-4" />
              <span>Edit Invoice</span>
            </Link>

            <button
              onClick={() => printInvoice()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#EAE1D3] text-[#3B1C47] font-bold text-xs hover:bg-[#FAF6F0] transition-colors"
            >
              <Printer className="w-4 h-4 text-purple-700" />
              <span>Print</span>
            </button>

            <button
              onClick={() => generateInvoicePDF('single-invoice-view', `Invoice_${invoice.invoice_number}`)}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#E85D04] hover:bg-[#D05000] text-white font-bold text-xs shadow-md transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </button>

            <button
              onClick={() => setShowDeleteModal(true)}
              className="p-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 transition-colors border border-red-200"
              title="Delete Invoice"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Invoice Printable View */}
        <div className="bg-gray-100 p-4 sm:p-8 rounded-3xl border border-[#EAE1D3] shadow-inner overflow-x-auto">
          <InvoicePreview invoice={invoice} id="single-invoice-view" />
        </div>

      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-5 border border-[#EAE1D3] relative">
            <button
              onClick={() => setShowDeleteModal(false)}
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
              Are you sure you want to delete invoice <strong className="text-[#3B1C47]">#{invoice.invoice_number}</strong>? This action cannot be undone.
            </p>

            <div className="pt-3 flex items-center justify-end gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-5 py-2.5 rounded-xl border border-gray-300 text-gray-700 font-bold text-xs hover:bg-gray-100 transition-colors"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-md transition-colors"
              >
                Delete Invoice
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
