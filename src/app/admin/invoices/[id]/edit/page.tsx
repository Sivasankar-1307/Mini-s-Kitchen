'use client';

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { InvoiceForm } from '@/components/admin/InvoiceForm';
import { getInvoiceById, updateInvoice } from '@/lib/invoiceService';
import { Invoice, InvoiceItem } from '@/lib/types';
import { ArrowLeft } from 'lucide-react';

interface PageParams {
  params: Promise<{ id: string }>;
}

export default function EditInvoicePage({ params }: PageParams) {
  const resolvedParams = use(params);
  const invoiceId = resolvedParams.id;
  const router = useRouter();

  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function loadInvoice() {
      setLoading(true);
      try {
        const data = await getInvoiceById(invoiceId);
        setInvoice(data);
      } catch (e) {
        console.error('Failed to load invoice for editing', e);
      } finally {
        setLoading(false);
      }
    }
    loadInvoice();
  }, [invoiceId]);

  const handleSave = async (
    invoiceData: Partial<Invoice>,
    itemsData: InvoiceItem[]
  ) => {
    const updated = await updateInvoice(invoiceId, invoiceData, itemsData);
    if (updated) {
      router.push(`/admin/invoices/${invoiceId}`);
    } else {
      router.push('/admin/invoices');
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="py-20 text-center space-y-3">
          <div className="w-10 h-10 border-4 border-[#E85D04] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-bold text-[#3B1C47] uppercase tracking-wider">
            Loading Invoice Data for Editing...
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
            The invoice you are trying to edit does not exist.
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
      <InvoiceForm
        initialInvoice={invoice}
        isEditing={true}
        onSave={handleSave}
      />
    </AdminLayout>
  );
}
