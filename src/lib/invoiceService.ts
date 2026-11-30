import { supabase, isSupabaseConfigured } from './supabase';
import { Invoice, InvoiceItem } from './types';

const STORAGE_KEY_INVOICES = 'minis_kitchen_invoices_db';

// Helper for local storage fallback when Supabase keys are not set
const getLocalInvoices = (): Invoice[] => {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY_INVOICES);
    if (!raw) {
      // Seed with sample invoice matching prompt if empty
      const sampleInvoice: Invoice = {
        id: 'inv-sample-2026002',
        invoice_number: '2026002',
        customer_name: 'Sakthivel Settipatty Muthusamy',
        company_name: 'Comrs Consulting Services',
        customer_address: 'Luitenant Lippenslaan 44\nPB 101 2140, Antwerpen',
        customer_vat_number: 'BE 0802.699.546',
        invoice_date: '2026-06-17',
        due_date: '2026-06-27',
        vat_percentage: 6.0,
        subtotal: 69.00,
        vat_amount: 4.14,
        total: 73.14,
        status: 'unpaid',
        created_at: new Date().toISOString(),
        items: [
          {
            id: 'item-1',
            description: 'Food delivered on 17-May-2026',
            quantity: 1,
            unit_price: 69.00,
            line_total: 69.00,
          },
        ],
      };
      localStorage.setItem(STORAGE_KEY_INVOICES, JSON.stringify([sampleInvoice]));
      return [sampleInvoice];
    }
    return JSON.parse(raw);
  } catch {
    return [];
  }
};

const saveLocalInvoices = (invoices: Invoice[]) => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY_INVOICES, JSON.stringify(invoices));
  } catch (e) {
    console.error('Failed to save to local storage', e);
  }
};

function buildInvoiceWritePayload(
  invoiceData: Partial<Invoice>,
  includeDiscountColumns: boolean
) {
  const basePayload = {
    invoice_number: invoiceData.invoice_number,
    customer_name: invoiceData.customer_name,
    company_name: invoiceData.company_name,
    customer_address: invoiceData.customer_address,
    customer_vat_number: invoiceData.customer_vat_number,
    invoice_date: invoiceData.invoice_date,
    due_date: invoiceData.due_date,
    vat_percentage: invoiceData.vat_percentage,
    subtotal: invoiceData.subtotal,
    vat_amount: invoiceData.vat_amount,
    total: invoiceData.total,
    status: invoiceData.status || 'unpaid',
  };

  if (!includeDiscountColumns) {
    return basePayload;
  }

  return {
    ...basePayload,
    discount_percentage: invoiceData.discount_percentage ?? 0,
    discount_amount: invoiceData.discount_amount ?? 0,
  };
}

function isDiscountColumnError(error: { code?: string; message?: string } | null): boolean {
  if (!error) return false;
  const msg = (error.message || '').toLowerCase();
  return (
    error.code === 'PGRST204' ||
    msg.includes('discount_percentage') ||
    msg.includes('discount_amount')
  );
}

// Generate next sequential invoice number YYYYNNN (e.g. 2026001, 2026002, 2026003)
export async function generateNextInvoiceNumber(): Promise<string> {
  const currentYear = new Date().getFullYear().toString();

  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabase
        .from('invoices')
        .select('invoice_number')
        .like('invoice_number', `${currentYear}%`)
        .order('invoice_number', { ascending: false })
        .limit(1);

      if (!error && data && data.length > 0) {
        const lastNum = data[0].invoice_number;
        const seqStr = lastNum.substring(currentYear.length);
        const nextSeq = parseInt(seqStr, 10) + 1;
        return `${currentYear}${nextSeq.toString().padStart(3, '0')}`;
      }
    } catch {
      // Fallback
    }
  }

  // Local storage fallback
  const localList = getLocalInvoices();
  const yearInvoices = localList.filter((inv) => inv.invoice_number.startsWith(currentYear));
  if (yearInvoices.length > 0) {
    const highest = yearInvoices.reduce((max, inv) => {
      const num = parseInt(inv.invoice_number.substring(currentYear.length), 10) || 0;
      return num > max ? num : max;
    }, 0);
    return `${currentYear}${(highest + 1).toString().padStart(3, '0')}`;
  }

  return `${currentYear}001`;
}

// Fetch all invoices
export async function getInvoices(): Promise<Invoice[]> {
  if (isSupabaseConfigured) {
    try {
      const { data: invoices, error } = await supabase
        .from('invoices')
        .select('*, invoice_items(*)')
        .order('created_at', { ascending: false });

      if (!error && invoices) {
        return invoices.map((inv: Invoice & { invoice_items?: InvoiceItem[] }) => ({
          ...inv,
          items: inv.invoice_items || [],
        }));
      }
    } catch (err) {
      console.error('Supabase fetch error, using local fallback:', err);
    }
  }

  return getLocalInvoices();
}

// Fetch invoice by ID
export async function getInvoiceById(id: string): Promise<Invoice | null> {
  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabase
        .from('invoices')
        .select('*, invoice_items(*)')
        .eq('id', id)
        .single();

      if (!error && data) {
        return {
          ...data,
          items: data.invoice_items || [],
        };
      }
    } catch (err) {
      console.error('Supabase fetch by ID error:', err);
    }
  }

  const localList = getLocalInvoices();
  return localList.find((inv) => inv.id === id) || null;
}

// Create new invoice
export async function createInvoice(
  invoiceData: Omit<Invoice, 'id' | 'created_at' | 'updated_at'>,
  itemsData: InvoiceItem[]
): Promise<Invoice> {
  const newId = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `inv-${Date.now()}`;

  const newInvoice: Invoice = {
    ...invoiceData,
    id: newId,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    items: itemsData.map((item) => ({
      ...item,
      id: item.id || (typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `item-${Math.random()}`),
      invoice_id: newId,
    })),
  };

  if (isSupabaseConfigured) {
    try {
      let { data: createdInvoice, error: invError } = await supabase
        .from('invoices')
        .insert({
          id: newId,
          ...buildInvoiceWritePayload(invoiceData, true),
        })
        .select()
        .single();

      if (isDiscountColumnError(invError)) {
        const retry = await supabase
          .from('invoices')
          .insert({
            id: newId,
            ...buildInvoiceWritePayload(invoiceData, false),
          })
          .select()
          .single();
        createdInvoice = retry.data;
        invError = retry.error;
      }

      if (!invError && createdInvoice) {
        const itemsToInsert = itemsData.map((it) => ({
          invoice_id: newId,
          description: it.description,
          quantity: it.quantity,
          unit_price: it.unit_price,
          line_total: it.line_total,
        }));

        const { data: insertedItems } = await supabase
          .from('invoice_items')
          .insert(itemsToInsert)
          .select();

        return {
          ...createdInvoice,
          discount_percentage: createdInvoice.discount_percentage ?? invoiceData.discount_percentage ?? 0,
          discount_amount: createdInvoice.discount_amount ?? invoiceData.discount_amount ?? 0,
          items: insertedItems || itemsToInsert,
        };
      }
    } catch (err) {
      console.error('Supabase create error:', err);
    }
  }

  // Local storage save
  const localList = getLocalInvoices();
  const updatedList = [newInvoice, ...localList];
  saveLocalInvoices(updatedList);
  return newInvoice;
}

// Update existing invoice
export async function updateInvoice(
  id: string,
  invoiceData: Partial<Invoice>,
  itemsData: InvoiceItem[]
): Promise<Invoice | null> {
  if (isSupabaseConfigured) {
    try {
      const nowIso = new Date().toISOString();
      let { data: updatedInv, error: invError } = await supabase
        .from('invoices')
        .update({
          ...buildInvoiceWritePayload(invoiceData, true),
          updated_at: nowIso,
        })
        .eq('id', id)
        .select()
        .single();

      if (isDiscountColumnError(invError)) {
        const retry = await supabase
          .from('invoices')
          .update({
            ...buildInvoiceWritePayload(invoiceData, false),
            updated_at: nowIso,
          })
          .eq('id', id)
          .select()
          .single();
        updatedInv = retry.data;
        invError = retry.error;
      }

      if (!invError && updatedInv) {
        // Delete existing items & re-insert
        await supabase.from('invoice_items').delete().eq('invoice_id', id);

        const itemsToInsert = itemsData.map((it) => ({
          invoice_id: id,
          description: it.description,
          quantity: it.quantity,
          unit_price: it.unit_price,
          line_total: it.line_total,
        }));

        const { data: insertedItems } = await supabase
          .from('invoice_items')
          .insert(itemsToInsert)
          .select();

        return {
          ...updatedInv,
          discount_percentage: updatedInv.discount_percentage ?? invoiceData.discount_percentage ?? 0,
          discount_amount: updatedInv.discount_amount ?? invoiceData.discount_amount ?? 0,
          items: insertedItems || itemsToInsert,
        };
      }
    } catch (err) {
      console.error('Supabase update error:', err);
    }
  }

  // Local storage update
  const localList = getLocalInvoices();
  const index = localList.findIndex((inv) => inv.id === id);
  if (index !== -1) {
    const existing = localList[index];
    const updated: Invoice = {
      ...existing,
      ...invoiceData,
      updated_at: new Date().toISOString(),
      items: itemsData.map((it) => ({ ...it, invoice_id: id })),
    };
    localList[index] = updated;
    saveLocalInvoices(localList);
    return updated;
  }

  return null;
}

// Delete invoice
export async function deleteInvoice(id: string): Promise<boolean> {
  if (isSupabaseConfigured) {
    try {
      const { error } = await supabase.from('invoices').delete().eq('id', id);
      if (!error) return true;
    } catch (err) {
      console.error('Supabase delete error:', err);
    }
  }

  const localList = getLocalInvoices();
  const filtered = localList.filter((inv) => inv.id !== id);
  saveLocalInvoices(filtered);
  return true;
}
