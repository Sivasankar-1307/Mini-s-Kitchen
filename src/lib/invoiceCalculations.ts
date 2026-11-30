import type { Invoice, InvoiceItem } from './types';

export interface InvoiceTotals {
  originalTotal: number;
  discountPercentage: number;
  discountAmount: number;
  subtotal: number;
  vatAmount: number;
  total: number;
}

/**
 * Computes invoice totals by applying the percentage discount to the sum of
 * line items before placing the discounted amount on the subtotal and
 * calculating VAT on that discounted subtotal.
 */
export function calculateInvoiceTotals(
  items: InvoiceItem[],
  discountPercentage: number,
  vatPercentage: number
): InvoiceTotals {
  const safeDiscountPct = Math.min(100, Math.max(0, Number(discountPercentage) || 0));
  const safeVatPct = Math.max(0, Number(vatPercentage) || 0);

  const originalTotal = Number(
    items.reduce((sum, item) => sum + (Number(item.line_total) || 0), 0).toFixed(2)
  );
  const discountAmount = Number((originalTotal * (safeDiscountPct / 100)).toFixed(2));
  const subtotal = Number((originalTotal - discountAmount).toFixed(2));
  const vatAmount = Number((subtotal * (safeVatPct / 100)).toFixed(2));
  const total = Number((subtotal + vatAmount).toFixed(2));

  return {
    originalTotal,
    discountPercentage: safeDiscountPct,
    discountAmount,
    subtotal,
    vatAmount,
    total,
  };
}

/**
 * Resolves original total and discount values from an invoice, deriving them
 * from items vs. subtotal when explicit discount fields are absent.
 */
export function resolveInvoiceDiscount(
  invoice: Pick<Invoice, 'items' | 'subtotal' | 'discount_percentage' | 'discount_amount'>
): {
  originalTotal: number;
  discountPercentage: number;
  discountAmount: number;
} {
  const items = invoice.items || [];
  const originalTotal = Number(
    items.reduce((sum, item) => sum + (Number(item.line_total) || 0), 0).toFixed(2)
  );
  const storedSubtotal = Number(invoice.subtotal) || 0;

  if (invoice.discount_percentage !== undefined && invoice.discount_percentage !== null) {
    const pct = Math.min(100, Math.max(0, Number(invoice.discount_percentage) || 0));
    const amt =
      invoice.discount_amount !== undefined && invoice.discount_amount !== null
        ? Number(invoice.discount_amount) || 0
        : Number((originalTotal * (pct / 100)).toFixed(2));
    return {
      originalTotal,
      discountPercentage: pct,
      discountAmount: amt,
    };
  }

  if (originalTotal > storedSubtotal && originalTotal > 0) {
    const discountAmount = Number((originalTotal - storedSubtotal).toFixed(2));
    const discountPercentage = Number(((discountAmount / originalTotal) * 100).toFixed(2));
    return {
      originalTotal,
      discountPercentage,
      discountAmount,
    };
  }

  return {
    originalTotal,
    discountPercentage: 0,
    discountAmount: 0,
  };
}
