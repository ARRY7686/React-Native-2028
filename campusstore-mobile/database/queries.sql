-- CampusStore query exercises (Assignment 7)
-- Expected results assume a fresh seed.sql run. IDs can differ in your project.

-- 1. All categories and all products
SELECT id, name, image FROM public.category ORDER BY id;
-- Expected: 5 rows (Stationery, Snacks, Study Gear, Bottles, Room Essentials)
SELECT id, name, category_id, quantity, price FROM public.products ORDER BY id;
-- Expected: 15 rows

-- 2. Products in one selected category (resolved by name, not an assumed ID)
SELECT id, name, quantity, price
FROM public.products
WHERE category_id = (SELECT id FROM public.category WHERE name = 'Bottles')
ORDER BY name;
-- Expected: Gym Shaker Bottle 299, Steel Water Bottle 399, Wood-Finish Flask 549

-- 3. Case-insensitive partial name search
SELECT id, name, price FROM public.products WHERE name ILIKE '%bottle%';
-- Expected: Gym Shaker Bottle, Steel Water Bottle

-- 4a. Products priced below ₹100
SELECT name, price FROM public.products WHERE price < 100 ORDER BY price;
-- Expected: Classic Salted Chips 20, Choco Chip Cookies 40, A5 Spiral Notebook 60

-- 4b. All products sorted by ascending price
SELECT name, price FROM public.products ORDER BY price ASC;
-- Expected: starts with Classic Salted Chips 20, ends with Laptop Backpack 1299

-- 5. Products joined to their category names
SELECT p.name AS product, p.price, c.name AS category
FROM public.products AS p
JOIN public.category AS c ON c.id = p.category_id
ORDER BY c.name, p.name;
-- Expected: 15 rows, each with its category name

-- 6. Product count per category, including categories with no products
SELECT c.name, COUNT(p.id) AS total_products
FROM public.category AS c
LEFT JOIN public.products AS p ON p.category_id = c.id
GROUP BY c.id, c.name
ORDER BY c.id;
-- Expected: 3 for each of the 5 categories (a new empty category would show 0)

-- 7. Targeted update of one product's image, then verify only that row changed
UPDATE public.products
SET image = 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500'
WHERE name = 'Steel Water Bottle'
  AND category_id = (SELECT id FROM public.category WHERE name = 'Bottles')
RETURNING id, name, image;
-- Expected: exactly 1 row returned

SELECT name, image FROM public.products
WHERE category_id = (SELECT id FROM public.category WHERE name = 'Bottles');
-- Expected: only Steel Water Bottle has the ?w=500 image
