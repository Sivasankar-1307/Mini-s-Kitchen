import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateInvoiceTotals,
  resolveInvoiceDiscount,
} from '../src/lib/invoiceCalculations.ts';

test('calculateInvoiceTotals applies 10% discount before subtotal and computes VAT on discounted subtotal', () => {
  const items = [
    { description: 'Event Catering', quantity: 2, unit_price: 50, line_total: 100 },
  ];

  const result = calculateInvoiceTotals(items, 10, 6);

  assert.deepEqual(result, {
    originalTotal: 100,
    discountPercentage: 10,
    discountAmount: 10,
    subtotal: 90,
    vatAmount: 5.4,
    total: 95.4,
  });
});

test('calculateInvoiceTotals rounds fractional discount and VAT amounts to two decimals', () => {
  const items = [
    { description: 'Food delivered', quantity: 1, unit_price: 69, line_total: 69 },
  ];

  const result = calculateInvoiceTotals(items, 10, 6);

  assert.deepEqual(result, {
    originalTotal: 69,
    discountPercentage: 10,
    discountAmount: 6.9,
    subtotal: 62.1,
    vatAmount: 3.73,
    total: 65.83,
  });
});

test('calculateInvoiceTotals keeps subtotal equal to original price when discount is 0%', () => {
  const items = [
    { description: 'Takeaway Order', quantity: 1, unit_price: 69, line_total: 69 },
  ];

  const result = calculateInvoiceTotals(items, 0, 6);

  assert.deepEqual(result, {
    originalTotal: 69,
    discountPercentage: 0,
    discountAmount: 0,
    subtotal: 69,
    vatAmount: 4.14,
    total: 73.14,
  });
});

test('calculateInvoiceTotals clamps discount percentage between 0 and 100', () => {
  const items = [
    { description: 'Party Platter', quantity: 1, unit_price: 80, line_total: 80 },
  ];

  const overDiscount = calculateInvoiceTotals(items, 150, 6);
  assert.equal(overDiscount.discountPercentage, 100);
  assert.equal(overDiscount.discountAmount, 80);
  assert.equal(overDiscount.subtotal, 0);
  assert.equal(overDiscount.vatAmount, 0);
  assert.equal(overDiscount.total, 0);

  const negativeDiscount = calculateInvoiceTotals(items, -15, 6);
  assert.equal(negativeDiscount.discountPercentage, 0);
  assert.equal(negativeDiscount.discountAmount, 0);
  assert.equal(negativeDiscount.subtotal, 80);
});

test('resolveInvoiceDiscount uses explicit discount fields when present and derives from items vs subtotal otherwise', () => {
  const explicit = resolveInvoiceDiscount({
    items: [{ description: 'Item', quantity: 1, unit_price: 100, line_total: 100 }],
    subtotal: 85,
    discount_percentage: 15,
    discount_amount: 15,
  });

  assert.deepEqual(explicit, {
    originalTotal: 100,
    discountPercentage: 15,
    discountAmount: 15,
  });

  const derived = resolveInvoiceDiscount({
    items: [{ description: 'Item', quantity: 1, unit_price: 100, line_total: 100 }],
    subtotal: 90,
  });

  assert.deepEqual(derived, {
    originalTotal: 100,
    discountPercentage: 10,
    discountAmount: 10,
  });
});
