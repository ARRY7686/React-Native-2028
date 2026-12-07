import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';

import ProductCard from '@/components/ProductCard';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  const handleAdd = (product: Product) => {
    Alert.alert('Coming soon', `Cart for ${product.name} is coming soon!`);
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      {category ? (
        <ScrollView contentContainerStyle={styles.listContent}>
          <Text style={styles.heading}>{category.name}</Text>
          <Text style={styles.subText}>{categoryProducts.length} items available</Text>
          <View style={styles.grid}>
            {categoryProducts.map((product) => (
              <View key={product.id} style={styles.productWrapper}>
                <ProductCard product={product} onAdd={handleAdd} />
              </View>
            ))}
          </View>
        </ScrollView>
      ) : (
        <View style={styles.notFound}>
          <Text style={styles.heading}>Category not found</Text>
          <Text style={styles.subText}>
            No category matches ID &quot;{id}&quot;. Go back to Home and pick one.
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  listContent: {
    padding: 16,
    paddingBottom: 32,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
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
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 16,
    marginHorizontal: -6,
    rowGap: 12,
  },
  productWrapper: {
    width: '50%',
    paddingHorizontal: 6,
  },
});
