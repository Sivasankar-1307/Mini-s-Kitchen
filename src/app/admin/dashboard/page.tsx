'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { getInvoices } from '@/lib/invoiceService';
import { Invoice } from '@/lib/types';
import { formatEUR, formatDateStr } from '@/components/admin/InvoicePreview';
import { FileText, PlusCircle, ArrowRight, Eye } from 'lucide-react';

export default function AdminDashboardPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await getInvoices();
        setInvoices(data);
      } catch (e) {
        console.error('Failed to load invoices', e);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const totalInvoices = invoices.length;
  const totalRevenue = invoices.reduce((sum, inv) => sum + (Number(inv.total) || 0), 0);
  const recentInvoices = invoices.slice(0, 5);

  return (
    <AdminLayout>
      <div className="space-y-8">
        
        {/* Page Banner */}
        <div className="bg-[#3B1C47] text-white p-6 sm:p-8 rounded-3xl border-b-4 border-[#E85D04] shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-[#E85D04] uppercase tracking-wider block mb-1">
              MINIs Enterprise Management
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold">
              Admin Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-purple-200 mt-1">
              Overview of business invoices and quick management options
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/admin/invoices/create"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E85D04] hover:bg-[#D05000] text-white font-bold text-xs shadow-md transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Create Invoice</span>
            </Link>

            <Link
              href="/admin/invoices"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition-colors"
            >
              <FileText className="w-4 h-4 text-[#E85D04]" />
              <span>Invoice History</span>
            </Link>
          </div>
        </div>

        {/* Summary Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-[#EAE1D3] shadow-xs flex items-center gap-4">
            <div className="p-4 bg-[#E85D04]/10 rounded-2xl text-[#E85D04]">
              <FileText className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs font-bold text-[#5F4E64] uppercase tracking-wider block">
                Total Invoices
              </span>
              <span className="font-serif text-3xl font-bold text-[#3B1C47]">
                {loading ? '...' : totalInvoices}
              </span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#EAE1D3] shadow-xs flex items-center gap-4">
            <div className="p-4 bg-emerald-50 rounded-2xl text-emerald-600">
              <span className="font-bold text-2xl">€</span>
            </div>
            <div>
              <span className="text-xs font-bold text-[#5F4E64] uppercase tracking-wider block">
                Total Revenue
              </span>
              <span className="font-serif text-3xl font-bold text-[#3B1C47]">
                {loading ? '...' : formatEUR(totalRevenue)}
              </span>
            </div>
          </div>
        </div>

        {/* Recent Invoices Table */}
        <div className="bg-white rounded-3xl border border-[#EAE1D3] shadow-md p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-[#EAE1D3] pb-4">
            <div>
              <h2 className="font-serif text-xl font-bold text-[#3B1C47]">
                Recent Invoices
              </h2>
              <p className="text-xs text-[#5F4E64]">
                Latest invoices generated for customers
              </p>
            </div>

            <Link
              href="/admin/invoices"
              className="text-xs font-bold text-[#E85D04] hover:underline flex items-center gap-1"
            >
              <span>View All ({totalInvoices})</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <p className="text-xs text-[#5F4E64] py-8 text-center">Loading recent invoices...</p>
          ) : recentInvoices.length === 0 ? (
            <div className="text-center py-10 space-y-3">
              <p className="text-sm font-semibold text-[#3B1C47]">No invoices created yet.</p>
              <Link
                href="/admin/invoices/create"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E85D04] text-white font-bold text-xs shadow-xs"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Create First Invoice</span>
              </Link>
            </div>
          ) : (
            <>
              {/* Mobile Invoice Card View */}
              <div className="block md:hidden space-y-3">
                {recentInvoices.map((inv) => (
                  <div key={inv.id} className="p-4 rounded-2xl bg-[#FAF6F0] border border-[#EAE1D3] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#3B1C47] text-sm">#{inv.invoice_number}</span>
                      <span className="text-xs font-bold text-[#E85D04] bg-[#E85D04]/10 px-2 py-0.5 rounded-md">
                        {formatEUR(inv.total)}
                      </span>
                    </div>

                    <div>
                      <p className="font-bold text-xs text-slate-800">{inv.customer_name}</p>
                      <p className="text-[11px] text-slate-500">{formatDateStr(inv.invoice_date)}</p>
                    </div>

                    <div className="pt-2 border-t border-[#EAE1D3] flex items-center justify-end">
                      <Link
                        href={`/admin/invoices/${inv.id}`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#3B1C47] text-white text-xs font-bold shadow-xs"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View Details</span>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop Invoice Table View */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#EAE1D3] text-xs font-bold text-[#3B1C47] uppercase tracking-wider">
                      <th className="py-3 px-3">Invoice #</th>
                      <th className="py-3 px-3">Customer</th>
                      <th className="py-3 px-3">Date</th>
                      <th className="py-3 px-3">Total</th>
                      <th className="py-3 px-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EAE1D3] text-xs">
                    {recentInvoices.map((inv) => (
                      <tr key={inv.id} className="hover:bg-[#FAF6F0] transition-colors">
                        <td className="py-3.5 px-3 font-bold text-[#3B1C47]">
                          {inv.invoice_number}
                        </td>
                        <td className="py-3.5 px-3 font-medium text-slate-800">
                          {inv.customer_name}
                        </td>
                        <td className="py-3.5 px-3 text-slate-600">
                          {formatDateStr(inv.invoice_date)}
                        </td>
                        <td className="py-3.5 px-3 font-bold text-[#3B1C47]">
                          {formatEUR(inv.total)}
                        </td>
                        <td className="py-3.5 px-3 text-right">
                          <Link
                            href={`/admin/invoices/${inv.id}`}
                            className="inline-flex items-center gap-1 text-xs font-bold text-[#E85D04] hover:underline"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>View</span>
                          </Link>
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
    </AdminLayout>
  );
}
