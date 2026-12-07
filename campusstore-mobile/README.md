# CampusStore

A campus-essentials browsing app built with Expo, React Native and TypeScript: stationery, snacks, study gear, bottles and room essentials.

## Run

```bash
cd campusstore-mobile
npm install
npx expo start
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
