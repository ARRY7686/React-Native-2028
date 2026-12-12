-- CampusStore read-only Data API permissions (Assignment 8)
-- Run once after schema.sql. Inspect existing policies first (step 4)
-- so you do not create duplicates.

-- 1. Operation privileges: client roles may only SELECT the catalogue.
REVOKE ALL PRIVILEGES ON TABLE public.category, public.products
FROM PUBLIC, anon, authenticated;

GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON TABLE public.category, public.products TO anon, authenticated;

-- 2. Keep RLS on (already enabled in schema.sql; repeating it is harmless).
ALTER TABLE public.category ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- 3. Row policies: everyone can read categories; only available products are visible.
--    No INSERT/UPDATE/DELETE policies are created for clients.
CREATE POLICY "Anyone can read categories"
ON public.category FOR SELECT TO anon, authenticated
USING (true);

CREATE POLICY "Anyone can read available products"
ON public.products FOR SELECT TO anon, authenticated
USING (is_available = true);

-- 4. Verify
SELECT tablename, rowsecurity FROM pg_tables
WHERE schemaname = 'public' AND tablename IN ('category', 'products');
-- Expected: rowsecurity = true for both

SELECT tablename, policyname, roles, cmd, qual
FROM pg_policies
WHERE schemaname = 'public' AND tablename IN ('category', 'products');
-- Expected: exactly the two SELECT policies above

SELECT role_name, table_name,
  has_table_privilege(role_name, table_name, 'SELECT') AS can_read,
  has_table_privilege(role_name, table_name, 'INSERT') AS can_insert,
  has_table_privilege(role_name, table_name, 'UPDATE') AS can_update,
  has_table_privilege(role_name, table_name, 'DELETE') AS can_delete
FROM (VALUES ('anon'), ('authenticated')) AS r(role_name)
CROSS JOIN (VALUES ('public.category'), ('public.products')) AS t(table_name);
-- Expected: can_read true, all write columns false, for all 4 rows
