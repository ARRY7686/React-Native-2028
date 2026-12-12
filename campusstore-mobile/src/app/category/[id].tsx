import { Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import FloatingCartBar from '@/components/FloatingCartBar';
import ProductCard from '@/components/ProductCard';
import { useCart } from '@/context/CartContext';
import type { Category } from '@/types/category';
import type { Product } from '@/types/product';
import { supabase } from '../../../utils/supabase';

// One grid cell: a real product, or a layout-only empty cell for odd counts.
type GridItem = { key: string; product: Product | null };

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { totalItems } = useCart();

  const [category, setCategory] = useState<Category | null>(null);
  const [categoryProducts, setCategoryProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Load the category and its products whenever the route ID changes.
  useEffect(() => {
    let active = true; // ignore responses for an old ID or after unmount
    setLoading(true);
    setError('');
    setCategory(null);
    setCategoryProducts([]);

    async function load() {
      if (!supabase) {
        setError('Supabase is not configured. Add your project URL and publishable key to .env.');
        setLoading(false);
        return;
      }
      // A non-numeric ID can never match a bigint id: treat it as not found.
      if (!/^\d+$/.test(id ?? '')) {
        setLoading(false);
        return;
      }

      const [categoryResult, productResult] = await Promise.all([
        supabase.from('category').select('id,name,image').eq('id', id).maybeSingle(),
        supabase
          .from('products')
          .select('id,name,image,category_id,quantity,price')
          .eq('category_id', id)
          .order('id'),
      ]);
      if (!active) return;

      if (categoryResult.error) {
        setError(`Could not load category: ${categoryResult.error.message}`);
      } else if (productResult.error) {
        setError(`Could not load products: ${productResult.error.message}`);
      } else {
        const row = categoryResult.data;
        setCategory(row ? { ...row, id: String(row.id) } : null);
        setCategoryProducts(
          (productResult.data ?? []).map((item) => ({
            ...item,
            id: String(item.id),
            category_id: String(item.category_id),
            price: Number(item.price),
          })),
        );
      }
      setLoading(false);
    }

    void load();
    return () => {
      active = false;
    };
  }, [id]);

  // Pad the UI list only; the empty cell is never a database product.
  const gridItems: GridItem[] = categoryProducts.map((product) => ({
    key: `product-${product.id}`,
    product,
  }));
  if (gridItems.length % 2 !== 0) {
    gridItems.push({ key: 'empty-cell', product: null });
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      {/* flex:1 area inside the bottom safe area; the cart bar floats over it */}
      <View style={styles.content}>
        {loading ? (
          <View style={styles.centered}>
            <Text style={styles.statusText}>Loading products...</Text>
          </View>
        ) : error ? (
          <View style={styles.centered}>
            <Text style={styles.notFoundEmoji}>⚠️</Text>
            <Text style={styles.heading}>Something went wrong</Text>
            <Text style={styles.notFoundText}>{error}</Text>
          </View>
        ) : category ? (
          <FlatList
            data={gridItems}
            keyExtractor={(item) => item.key}
            numColumns={2}
            columnWrapperStyle={styles.row}
            contentContainerStyle={[
              styles.listContent,
              totalItems > 0 && styles.listContentWithCartBar,
            ]}
            ListHeaderComponent={
              <View style={styles.header}>
                <Text style={styles.heading}>{category.name}</Text>
                <Text style={styles.subText}>
                  {categoryProducts.length} items available
                </Text>
              </View>
            }
            renderItem={({ item }) => (
              <View style={styles.productWrapper}>
                {item.product && <ProductCard product={item.product} />}
              </View>
            )}
            ListEmptyComponent={
              <View style={styles.emptyState}>
                <Text style={styles.emptyEmoji}>📦</Text>
                <Text style={styles.emptyTitle}>No items here yet</Text>
                <Text style={styles.emptyText}>
                  The campus store hasn&apos;t stocked {category.name} yet. Check back
                  soon!
                </Text>
              </View>
            }
          />
        ) : (
          <View style={styles.centered}>
            <Text style={styles.notFoundEmoji}>🔍</Text>
            <Text style={styles.heading}>Category not found</Text>
            <Text style={styles.notFoundText}>
              No category matches ID &quot;{id}&quot;. Go back to Home and pick one.
            </Text>
          </View>
        )}
        <FloatingCartBar />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  content: {
    flex: 1,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  statusText: {
    fontSize: 15,
    color: '#475569',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 24,
    flexGrow: 1,
  },
  // Room for the floating bar so the last row can scroll above it.
  listContentWithCartBar: {
    paddingBottom: 100,
  },
  header: {
    marginBottom: 16,
  },
  heading: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0F172A',
  },
  subText: {
    marginTop: 6,
    fontSize: 14,
    color: '#475569',
  },
  row: {
    gap: 12,
    marginBottom: 12,
  },
  productWrapper: {
    flex: 1,
    minWidth: 0,
  },
  emptyState: {
    alignItems: 'center',
    marginTop: 40,
    padding: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
  },
  emptyEmoji: {
    fontSize: 36,
  },
  emptyTitle: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
  },
  emptyText: {
    marginTop: 6,
    fontSize: 14,
    color: '#475569',
    textAlign: 'center',
  },
  notFoundEmoji: {
    fontSize: 40,
    marginBottom: 8,
  },
  notFoundText: {
    marginTop: 6,
    fontSize: 14,
    color: '#475569',
    textAlign: 'center',
  },
});
