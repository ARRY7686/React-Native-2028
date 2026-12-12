# CampusStore Data API tests (Assignment 8)

Use **your project URL** and the **publishable key** (`sb_publishable_...`) only. Never use the database password or the secret/service-role key here.

## Postman setup

- Environment variables: `SUPABASE_URL` = `https://<project-ref>.supabase.co`, `SUPABASE_PUBLISHABLE_KEY` = your publishable key.
- Authorization: No Auth. Header: `apikey: {{SUPABASE_PUBLISHABLE_KEY}}`.
- Redact the key and project ref in every screenshot or export you submit.

## Read tests (expect HTTP 200 and a JSON array)

| # | Request | Expected |
|---|---|---|
| 1 | `GET {{SUPABASE_URL}}/rest/v1/category?select=*` | 5 categories |
| 2 | `GET {{SUPABASE_URL}}/rest/v1/products?select=*` | 15 products |
| 3 | `GET {{SUPABASE_URL}}/rest/v1/products?select=*&category_id=eq.<Bottles id>` | 3 bottle products (use the real ID from request 1) |
| 4 | `GET {{SUPABASE_URL}}/rest/v1/products?select=*&price=lt.100&order=price.asc` | Chips 20, Cookies 40, Notebook 60 |
| 5 | `GET {{SUPABASE_URL}}/rest/v1/products?select=name,price&order=price.asc` | All 15, cheapest first |

## Denied write test

`PATCH {{SUPABASE_URL}}/rest/v1/products?id=eq.<a product id>` with headers `apikey`, `Content-Type: application/json`, `Prefer: return=representation` and a body that sets the price to its current value, e.g. `{"price": 399}` (a no-op).

Expected: **401** with `"code": "42501"`, `"message": "permission denied for table products"`. Then repeat request 2 (or check Table Editor) to confirm the price is unchanged.

## is_available test

1. In Table Editor set one product's `is_available` to `false`.
2. Repeat request 2: that product is missing (14 rows).
3. Set it back to `true` and confirm it reappears.

## Exposure vs privileges vs policies

- **Table exposure** (Data API settings) decides whether a table has a REST endpoint at all.
- **Privileges** (GRANT/REVOKE) decide which operations a role may run on the table. `anon` and `authenticated` have SELECT only, so the PATCH fails before any row is checked.
- **RLS policies** decide which rows a permitted operation can see. With RLS on, the SELECT policies allow all categories and only products with `is_available = true`.
- The publishable key is meant for clients: it only identifies the project and requests run as `anon`, so it is safe in the app bundle. The secret key and database password bypass these rules and must never ship in the app.
- A SELECT that works in the SQL Editor proves nothing about the API, because the editor runs as a privileged role.
