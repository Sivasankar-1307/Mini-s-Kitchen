export interface InvoiceItem {
  id?: string;
  invoice_id?: string;
  description: string;
  quantity: number;
  unit_price: number;
  line_total: number;
}

export interface Invoice {
  id: string;
  invoice_number: string;
  customer_name: string;
  company_name?: string;
  customer_address: string;
  customer_vat_number?: string;
  invoice_date: string;
  due_date: string;
  discount_percentage?: number;
  discount_amount?: number;
  vat_percentage: number;
  subtotal: number;
  vat_amount: number;
  total: number;
  status?: 'paid' | 'unpaid' | 'pending';
  created_at?: string;
  updated_at?: string;
  items?: InvoiceItem[];
}
