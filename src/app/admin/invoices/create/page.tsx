'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { InvoiceForm } from '@/components/admin/InvoiceForm';
import { createInvoice } from '@/lib/invoiceService';
import { Invoice, InvoiceItem } from '@/lib/types';

export default function CreateInvoicePage() {
  const router = useRouter();

  const handleSave = async (
    invoiceData: Omit<Invoice, 'id'>,
    itemsData: InvoiceItem[]
  ) => {
    const created = await createInvoice(invoiceData, itemsData);
    if (created && created.id) {
      router.push(`/admin/invoices/${created.id}`);
    } else {
      router.push('/admin/invoices');
    }
  };

  return (
    <AdminLayout>
      <InvoiceForm onSave={handleSave} />
    </AdminLayout>
  );
}
