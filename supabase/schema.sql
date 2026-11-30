-- ==============================================================================
-- MINI'S ENTERPRISE — SUPABASE IDEMPOTENT SQL MIGRATION
-- ==============================================================================

-- 1. Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Helper Function to Check Admin Privileges for RLS Security
CREATE OR REPLACE FUNCTION is_admin_user()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN (
    auth.role() = 'authenticated' AND (
      LOWER(COALESCE(auth.jwt() ->> 'email', '')) = 'minisenterprise@gmail.com' OR
      COALESCE((auth.jwt() -> 'user_metadata' ->> 'is_admin')::boolean, false) = true
    )
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 3. Invoices Table
CREATE TABLE IF NOT EXISTS public.invoices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_number TEXT UNIQUE NOT NULL DEFAULT '',
  customer_name TEXT NOT NULL,
  company_name TEXT,
  customer_address TEXT NOT NULL,
  customer_vat_number TEXT,
  invoice_date DATE NOT NULL DEFAULT CURRENT_DATE,
  due_date DATE NOT NULL,
  discount_percentage NUMERIC(5, 2) NOT NULL DEFAULT 0.00,
  discount_amount NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
  vat_percentage NUMERIC(5, 2) NOT NULL DEFAULT 6.00,
  subtotal NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
  vat_amount NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
  total NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
  status TEXT NOT NULL DEFAULT 'unpaid',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.invoices
  ADD COLUMN IF NOT EXISTS discount_percentage NUMERIC(5, 2) NOT NULL DEFAULT 0.00,
  ADD COLUMN IF NOT EXISTS discount_amount NUMERIC(10, 2) NOT NULL DEFAULT 0.00;

-- 4. Invoice Items Table
CREATE TABLE IF NOT EXISTS public.invoice_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_id UUID NOT NULL REFERENCES public.invoices(id) ON DELETE CASCADE,
  description TEXT NOT NULL,
  quantity NUMERIC(10, 2) NOT NULL DEFAULT 1,
  unit_price NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
  line_total NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for Query Performance
CREATE INDEX IF NOT EXISTS idx_invoice_items_invoice_id ON public.invoice_items(invoice_id);
CREATE INDEX IF NOT EXISTS idx_invoices_invoice_number ON public.invoices(invoice_number);

-- 5. Concurrency-Safe Yearly Resetting Invoice Number Generator (Format: YYYYNNN e.g., 2026001, 2026125 -> 2027001)
CREATE OR REPLACE FUNCTION generate_yearly_invoice_number()
RETURNS TRIGGER AS $$
DECLARE
  target_year TEXT;
  max_seq INT;
  next_seq INT;
  new_inv_num TEXT;
BEGIN
  -- Determine target year from invoice_date or current date
  IF NEW.invoice_date IS NOT NULL THEN
    target_year := TO_CHAR(NEW.invoice_date, 'YYYY');
  ELSE
    target_year := TO_CHAR(CURRENT_DATE, 'YYYY');
  END IF;

  -- Acquire transaction-level advisory lock per year for absolute concurrency safety
  PERFORM pg_advisory_xact_lock(hashtext('invoice_number_' || target_year));

  -- Get highest sequence number for this specific year (restarts at 001 every calendar year)
  SELECT COALESCE(
    MAX(
      NULLIF(SUBSTRING(invoice_number FROM LENGTH(target_year) + 1), '')::INTEGER
    ),
    0
  )
  INTO max_seq
  FROM public.invoices
  WHERE invoice_number LIKE target_year || '%';

  next_seq := max_seq + 1;
  new_inv_num := target_year || LPAD(next_seq::TEXT, 3, '0');

  -- Auto-generate if invoice_number is omitted, empty, or set to placeholder
  IF NEW.invoice_number IS NULL OR NEW.invoice_number = '' OR NEW.invoice_number = 'AUTO' THEN
    NEW.invoice_number := new_inv_num;
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-assign sequential invoice number BEFORE INSERT
DROP TRIGGER IF EXISTS trg_generate_yearly_invoice_number ON public.invoices;
CREATE TRIGGER trg_generate_yearly_invoice_number
  BEFORE INSERT ON public.invoices
  FOR EACH ROW
  EXECUTE FUNCTION generate_yearly_invoice_number();

-- Trigger for auto updated_at timestamp BEFORE UPDATE
CREATE OR REPLACE FUNCTION update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_update_invoices_timestamp ON public.invoices;
CREATE TRIGGER trg_update_invoices_timestamp
  BEFORE UPDATE ON public.invoices
  FOR EACH ROW
  EXECUTE FUNCTION update_timestamp();

-- 6. Row Level Security (RLS) & Strict Admin Access Policies
ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invoice_items ENABLE ROW LEVEL SECURITY;

-- Clean up existing policies for idempotency
DROP POLICY IF EXISTS "Admins select invoices" ON public.invoices;
DROP POLICY IF EXISTS "Admins insert invoices" ON public.invoices;
DROP POLICY IF EXISTS "Admins update invoices" ON public.invoices;
DROP POLICY IF EXISTS "Admins delete invoices" ON public.invoices;

DROP POLICY IF EXISTS "Admins select invoice_items" ON public.invoice_items;
DROP POLICY IF EXISTS "Admins insert invoice_items" ON public.invoice_items;
DROP POLICY IF EXISTS "Admins update invoice_items" ON public.invoice_items;
DROP POLICY IF EXISTS "Admins delete invoice_items" ON public.invoice_items;

-- Strict Admin Policies for `invoices` Table (Anonymous / non-admin users have ZERO access)
CREATE POLICY "Admins select invoices" ON public.invoices
  FOR SELECT TO authenticated
  USING (is_admin_user());

CREATE POLICY "Admins insert invoices" ON public.invoices
  FOR INSERT TO authenticated
  WITH CHECK (is_admin_user());

CREATE POLICY "Admins update invoices" ON public.invoices
  FOR UPDATE TO authenticated
  USING (is_admin_user());

CREATE POLICY "Admins delete invoices" ON public.invoices
  FOR DELETE TO authenticated
  USING (is_admin_user());

-- Strict Admin Policies for `invoice_items` Table
CREATE POLICY "Admins select invoice_items" ON public.invoice_items
  FOR SELECT TO authenticated
  USING (is_admin_user());

CREATE POLICY "Admins insert invoice_items" ON public.invoice_items
  FOR INSERT TO authenticated
  WITH CHECK (is_admin_user());

CREATE POLICY "Admins update invoice_items" ON public.invoice_items
  FOR UPDATE TO authenticated
  USING (is_admin_user());

CREATE POLICY "Admins delete invoice_items" ON public.invoice_items
  FOR DELETE TO authenticated
  USING (is_admin_user());
