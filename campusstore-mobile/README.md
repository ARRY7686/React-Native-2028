# CampusStore

A campus-essentials browsing app built with Expo, React Native and TypeScript: stationery, snacks, study gear, bottles and room essentials.

## Setup and run

1. Create your own Supabase project and run, in the SQL Editor, `database/schema.sql`, then `database/seed.sql`, then `database/permissions.sql` (see A6-A8 below).
2. Copy `.env.example` to `.env` and fill in your project URL and **publishable** key:

   ```env
   EXPO_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
   EXPO_PUBLIC_SUPABASE_KEY=sb_publishable_...
   ```

3. Install and start:

   ```bash
   cd campusstore-mobile
   npm install
   npx expo start -c
   ```

Open it with Expo Go on a phone, or press `a` / `i` for an emulator/simulator.

## Assignment 1: Static home

- Header with app name, tagline and campus location (horizontal rows with `flexDirection: 'row'`).
- Search `TextInput` with a placeholder (uncontrolled for now).
- `ScrollView` with the "Shop by Category" title and intro text.
- All styles in `StyleSheet.create`; content inside `SafeAreaView`; all text inside `Text`.

## Assignment 2: Interactive home + categories

- Search is a controlled `TextInput` (`searchQuery` state with `value` / `onChangeText`).
- The clear (✕) button shows only when the input is not empty.
- "Searching for: ..." preview shows when the trimmed text is not empty (no filtering yet).
- `src/data/categories.ts` exports the `Category` type and 5 campus categories.
- `src/components/CategoryCard.tsx` takes `category` and `onPress` props and renders the image and name in a `Pressable`.
- Home renders a 3-column grid with `categories.map` and `flexWrap`; tapping a card shows an alert with its name.

## Assignment 3: Category navigation

- `src/app/_layout.tsx` is the root `Stack`; `src/app/(tabs)/_layout.tsx` keeps the Home/Explore native tabs.
- Tapping a category calls `router.push({ pathname: '/category/[id]', params: { id } })`.
- `src/app/category/[id].tsx` reads `id` with `useLocalSearchParams`, finds the category with `categories.find`, and sets the header title to `category?.name ?? 'Category'`.
- An unknown ID (for example `/category/999`) shows "Category not found" instead of crashing. Back returns to Home.

## Assignment 4: Products and reusable product cards

- `src/data/products.ts` exports the `Product` type and 14 campus products (2-3 per category). Each `categoryId` matches a real `Category.id`; `price` is a number and the UI adds ₹.
- `src/components/ProductCard.tsx` takes `product` and `onAdd` props and shows the image, name (max 2 lines), pack size, price and an ADD button.
- The category screen uses `products.filter(product => product.categoryId === id)` and renders the cards with `ScrollView` + `map`.
- ADD shows a product-specific "coming soon" alert. There is no cart state.

## Assignment 5: FlatList catalogue

- The category screen renders products with a `FlatList`: `data`, `renderItem={({ item }) => ...}`, `keyExtractor={(item) => item.id}`, `numColumns={2}` and `columnWrapperStyle` for the two-card rows.
- `ListHeaderComponent` shows the category name and item count.
- `ListEmptyComponent` shows "No items here yet" for a valid category with zero products.
- An unknown ID shows a separate "Category not found" view outside the list.

### Navigation flow (at A5)

```text
Root Stack (src/app/_layout.tsx)
├── (tabs)  Native tabs
│   ├── Home     /          search + category grid
│   └── Explore  /explore
└── category/[id]  /category/1 ... /category/5
        ├── valid ID with products  -> FlatList of ProductCards
        ├── valid ID, no products   -> ListEmptyComponent
        └── unknown ID (e.g. 999)   -> "Category not found"
```

Home -> tap a category card -> `router.push('/category/[id]')` -> Back returns to Home.

### Folder tree (at A5)

```text
src/
  app/
    _layout.tsx          root Stack
    (tabs)/
      _layout.tsx        native tabs
      index.tsx          Home
      explore.tsx        Explore (template)
    category/
      [id].tsx           category products
  components/
    CategoryCard.tsx
    ProductCard.tsx
  data/
    categories.ts
    products.ts
```

### TypeScript models (at A5)

```ts
type Category = { id: string; name: string; image: string };

type Product = {
  id: string;
  categoryId: string; // refers to Category.id
  name: string;
  price: number;      // shown as ₹ in the UI
  quantity: string;   // pack size, not a cart count
  image: string;
};
```

### Test scenarios (at A5)

| Scenario | Expected |
|---|---|
| Open the app | Home shows the header, search box and 5 category cards |
| Type in search | Clear (✕) button and "Searching for: ..." appear; ✕ empties the box |
| Tap each category | Opens that category with the right title and only its products |
| Tap ADD | Alert names that product; no cart |
| Open `/category/999` | "Category not found", no crash |
| Valid category with no products (temporarily set `categoryProducts` to `[]`) | "No items here yet" |
| Back / tabs | Back returns to Home; Home and Explore tabs still switch |

### Screenshots (A5, local data)

| Category (Bottles) | Unknown category |
|---|---|
| ![Category](screenshots/category.png) | ![Not found](screenshots/not-found.png) |

## Assignment 6: Supabase database

The schema lives in [`database/schema.sql`](database/schema.sql). It is run once in the SQL Editor of a new Supabase project; Data API is on and RLS is enabled on both tables.

```text
category (1) ──< products (many)

category: id (identity PK), name (unique, not null), image (not null), created_at
products: id (identity PK), name, category_id (FK -> category.id), quantity, price (numeric >= 0),
          image, stock (>= 0, default 0), is_available (default true), created_at
```

- One category has many products; each product belongs to exactly one category through `category_id`.
- The foreign key uses `ON DELETE RESTRICT`, so a category that still has products cannot be deleted, and a product cannot point at a missing category.
- `price` is numeric with a `CHECK (price >= 0)`; `quantity` is the pack size text (`750 ml`), not stock.
- The commented tests at the end of `schema.sql` (negative price, unknown category, missing image, deleting a used category) must all fail.
- RLS is enabled with no write policies. The app still uses the local arrays at this milestone.

## Assignment 7: Seed data and SQL

- [`database/seed.sql`](database/seed.sql) inserts 5 categories and 15 products (3 per category, so every grid has an odd count). Category IDs come from a JOIN on the name, never from assumed sequential IDs. Re-running it does not duplicate rows (`ON CONFLICT` for categories, `NOT EXISTS` for products).
- Manual insertion: the Stationery category is added by hand in Table Editor first; the batch insert then skips it.
- [`database/queries.sql`](database/queries.sql) answers the required questions (list, filter by category, ILIKE search, price < ₹100, sort, JOIN, LEFT JOIN count, targeted UPDATE), with the expected result under each query.
- All images are HTTPS Unsplash photos. The app still uses the local arrays at this milestone.

## Assignment 8: Read-only Data API

- [`database/permissions.sql`](database/permissions.sql): `anon` and `authenticated` get `SELECT` only on both tables (all other privileges revoked), RLS stays on, and two SELECT policies allow all categories and only `is_available = true` products. Its verify queries show RLS, the policies and the privilege matrix.
- [`database/api-tests.md`](database/api-tests.md): the Postman read requests, the denied no-op PATCH (expected 401 / `42501`), the `is_available` hide-and-restore test, and the exposure vs privileges vs policies explanation.
- Only the project URL and publishable key are used by clients. No keys are committed.

## Assignment 9: Live categories on Home

- `utils/supabase.ts` creates the client from `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_KEY` (publishable key only). If either is missing the client is `null` and Home shows a readable configuration error.
- Copy `.env.example` to `.env` and fill in your own values; `.env` is git-ignored. Restart with `npx expo start -c` after changing it.
- `Category` now lives in `src/types/category.ts`.
- Home fetches `id,name,image` from `category` once per mount in `useEffect`, converts IDs to strings for navigation, and ignores late responses after unmount. It shows loading, error and "No categories available yet." states, and still renders the same `CategoryCard` grid, search preview and navigation.
- **Known limitation at this checkpoint:** the category screen still uses the local A5 product arrays. Their IDs `1`-`5` match the IDs a fresh `seed.sql` run generates. A10 removes them.

## Assignment 10: Live product catalogue

All categories and products now come from Supabase; `src/data/` has been deleted.

- `src/app/category/[id].tsx` reads the route `id` and runs two independent queries together with `Promise.all`: the category (`.eq('id', id).maybeSingle()`) and its products (`.eq('category_id', id)`). It refetches when `id` changes, clears the previous category's data first, and ignores responses that arrive after the ID changed or the screen closed.
- IDs are converted to strings and `price` to a number. `Product` lives in `src/types/product.ts` and uses `category_id`.
- States: loading, request error, "Category not found" (unknown or non-numeric ID) and "No items here yet" (valid category with zero products) are all distinct.
- Two-column `FlatList`: when the count is odd, a layout-only empty cell keeps the last card half-width. It is never a product, and the header count uses the real products.
- ADD still shows a product-specific placeholder alert; there is no cart at this milestone.

### Architecture

```text
Expo app (publishable key, anon role)
  Home            -> supabase.from('category').select('id,name,image')
  category/[id]   -> Promise.all([ category by id (maybeSingle), products by category_id ])
        |
        v  HTTPS Data API (PostgREST)
Supabase Postgres
  GRANT SELECT only  ->  RLS SELECT policies  ->  category, products (is_available = true)
```

### Folder tree

```text
campusstore-mobile/
  database/   schema.sql, seed.sql, queries.sql, permissions.sql, api-tests.md
  utils/      supabase.ts
  src/
    app/      _layout.tsx, (tabs)/{_layout,index,explore}.tsx, category/[id].tsx
    components/ CategoryCard.tsx, ProductCard.tsx
    types/    category.ts, product.ts
  .env.example
```

### Schema relationship and models

`category (1) ──< products (many)` through `products.category_id -> category.id` (see A6).

```ts
type Category = { id: string; name: string; image: string };
type Product = { id: string; name: string; image: string; category_id: string; quantity: string; price: number };
```

### Security model

- The app ships only the project URL and the publishable key. Both are public by design; requests run as `anon`.
- Database privileges allow only `SELECT` on `category` and `products`; RLS policies limit products to `is_available = true`. Writes from the app or Postman with this key are denied.
- The secret key and database password are never in the app or the repo. `.env` is git-ignored.

### Test scenarios

| Scenario | Expected |
|---|---|
| Open Home | 5 categories from Supabase (loading text first) |
| No `.env` | Home and category screens show "Supabase is not configured" |
| Network/request failure | Error message, distinct from empty or not found |
| Tap each category | Only that category's products, title and real count |
| Odd product count (3) | Last card stays half-width |
| Add a temporary category with no products | "No items here yet"; delete it afterwards |
| Open `/category/999` | "Category not found" |
| Edit a product's name/price/image in Supabase, reopen the category | Shows the new value, no code change |
| Insert a new product, reopen its category | New product appears |
| Tap ADD | Product-specific "coming soon" alert |
| Back, tabs, search preview | All still work |

**Known limitation:** product and category images are external Unsplash URLs. If one is blocked or removed, its card shows the grey placeholder background; update the URL in Supabase to fix it.

## Class 5: Cart

Built on top of A10 (this replaces the A10 ADD alert with a real in-memory cart).

- **Cart context** (`src/context/CartContext.tsx`, provided once in `src/app/_layout.tsx`): `cartItems`, `addToCart`, `decrementQuantity`, `getProductCount`, plus `totalItems`, `totalAmount`, `removeFromCart` and `clearCart`. Counts never go to 0 or below: an item is dropped when its count reaches 0.
- **ProductCard** shows ADD, then − count + controls, using the context directly (no `onAdd` prop).
- **Floating cart bar** (`src/components/FloatingCartBar.tsx`): green bar on the category screen with "N item(s)", the total to two decimals and View Cart. It is hidden when the cart is empty, floats over the list as a sibling of the `FlatList` inside the bottom safe area, and the list gets extra bottom padding while it is visible so the last row is not covered.
- **Cart screen** (`src/app/cart.tsx`, route `/cart`, title "My Cart"): a `FlatList` keyed by product ID showing image, name, pack size, `₹price × count` and the line subtotal, then the unit count and cart total. An empty cart shows "Your cart is empty" with Start Shopping (`router.replace('/')`).

**Derived state:** `totalItems` and `totalAmount` are not stored in `useState`. They are calculated with `reduce` from `cartItems` on every render, so they can never drift out of sync with the items.

**Shared state:** there is one `CartProvider` at the root of the navigation stack. The category screens, the bar and the cart screen all call `useCart()` and read the same state, so going to `/cart` and back keeps the cart. Nothing is fetched from Supabase or passed in route params. The cart lives in memory only, so reloading the app empties it.

| Test | Expected |
|---|---|
| Open a category with an empty cart | No bar |
| ADD a product | Card shows 1; bar shows 1 item and its price |
| + on that product | 2 items, total doubles |
| ADD a product in another category | Bar shows the combined total |
| View Cart | Both products with correct line totals and cart total |
| Back | Counts and totals unchanged |
| − to 0 on a product | It disappears from the cart |
| Remove the last unit | Bar disappears |
| Open `/cart` with an empty cart | Empty message; Start Shopping goes Home |
| Scroll to the end of a category with the bar visible | Last row is above the bar |
| Reload | Cart is empty (in-memory only) |
