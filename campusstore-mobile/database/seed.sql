-- CampusStore seed data (Assignment 7)
-- Safe to re-run: categories use ON CONFLICT and products are only inserted
-- if the same name does not already exist in the same category.
--
-- Manual insertion demo: before running this file, insert the 'Stationery'
-- category by hand in Table Editor (name + image below). The batch insert then
-- skips it instead of creating a duplicate.

INSERT INTO public.category (name, image)
VALUES
  ('Stationery',      'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=300'),
  ('Snacks',          'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=300'),
  ('Study Gear',      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=300'),
  ('Bottles',         'https://images.unsplash.com/photo-1625708458528-802ec79b1ed8?w=300'),
  ('Room Essentials', 'https://images.unsplash.com/photo-1517705008128-361805f42e86?w=300')
ON CONFLICT (name) DO NOTHING;

-- Category IDs are resolved by name through the JOIN, never hardcoded.
INSERT INTO public.products (name, category_id, quantity, price, image, stock)
SELECT v.name, c.id, v.quantity, v.price, v.image, v.stock
FROM (VALUES
  ('Stationery',      'A5 Spiral Notebook',   '200 pages', 60,   'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400', 120),
  ('Stationery',      'Colour Pencils',       '12 pencils', 120, 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=400', 45),
  ('Stationery',      'Pens and Markers Kit', '20 pieces', 150,  'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=400', 30),
  ('Snacks',          'Classic Salted Chips', '52 g',      20,   'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400', 200),
  ('Snacks',          'Chocolate Bar Combo',  '6 bars',    199,  'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400', 60),
  ('Snacks',          'Choco Chip Cookies',   '150 g',     40,   'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400', 90),
  ('Study Gear',      'Laptop Backpack',      '1 bag',     1299, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', 15),
  ('Study Gear',      'Over-Ear Headphones',  '1 piece',   999,  'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', 12),
  ('Study Gear',      'Desk Calculator',      '1 piece',   450,  'https://images.unsplash.com/photo-1564939558297-fc396f18e5c7?w=400', 25),
  ('Bottles',         'Steel Water Bottle',   '750 ml',    399,  'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400', 40),
  ('Bottles',         'Wood-Finish Flask',    '500 ml',    549,  'https://images.unsplash.com/photo-1589365278144-c9e705f843ba?w=400', 18),
  ('Bottles',         'Gym Shaker Bottle',    '600 ml',    299,  'https://images.unsplash.com/photo-1610824352934-c10d87b700cc?w=400', 35),
  ('Room Essentials', 'Study Desk Lamp',      '1 lamp',    799,  'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400', 20),
  ('Room Essentials', 'Soft Pillow',          '1 pillow',  349,  'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=400', 50),
  ('Room Essentials', 'Ceramic Coffee Mug',   '350 ml',    199,  'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400', 70)
) AS v(category_name, name, quantity, price, image, stock)
JOIN public.category AS c ON c.name = v.category_name
WHERE NOT EXISTS (
  SELECT 1 FROM public.products AS p
  WHERE p.name = v.name AND p.category_id = c.id
);

-- Expected: 5 categories, 15 products, 3 per category (odd counts for grid testing).
SELECT COUNT(*) AS categories FROM public.category;
SELECT COUNT(*) AS products FROM public.products;
