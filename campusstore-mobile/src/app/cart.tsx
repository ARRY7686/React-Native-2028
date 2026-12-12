import { Stack, useRouter } from 'expo-router';
import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useCart } from '@/context/CartContext';

export default function CartScreen() {
  const router = useRouter();
  // Same root CartProvider as the category screens: no fetching, no route params.
  const { cartItems, totalItems, totalAmount } = useCart();

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <Stack.Screen options={{ title: 'My Cart' }} />
      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.product.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          totalItems > 0 ? (
            <View style={styles.header}>
              <Text style={styles.heading}>Your Cart</Text>
              <Text style={styles.subText}>
                {totalItems} {totalItems === 1 ? 'item' : 'items'} in your cart
              </Text>
            </View>
          ) : undefined
        }
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Image
              source={{ uri: item.product.image }}
              style={styles.image}
              resizeMode="cover"
              accessibilityLabel={item.product.name}
            />
            <View style={styles.details}>
              <Text style={styles.name} numberOfLines={2}>
                {item.product.name}
              </Text>
              <Text style={styles.packSize}>{item.product.quantity}</Text>
              <Text style={styles.unitLine}>
                ₹{item.product.price} × {item.count}
              </Text>
            </View>
            <Text style={styles.lineTotal}>
              ₹{(item.product.price * item.count).toFixed(2)}
            </Text>
          </View>
        )}
        ListFooterComponent={
          totalItems > 0 ? (
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Cart Total</Text>
              <Text style={styles.totalAmount}>₹{totalAmount.toFixed(2)}</Text>
            </View>
          ) : undefined
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyEmoji}>🛒</Text>
            <Text style={styles.heading}>Your cart is empty</Text>
            <Text style={styles.subText}>Add some campus essentials to get started.</Text>
            <Pressable
              style={styles.startButton}
              onPress={() => router.replace('/')}
              accessibilityRole="button"
              accessibilityLabel="Start shopping"
            >
              <Text style={styles.startButtonText}>Start Shopping</Text>
            </Pressable>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  listContent: {
    padding: 16,
    flexGrow: 1,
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
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    marginBottom: 12,
  },
  image: {
    width: 64,
    height: 64,
    borderRadius: 10,
    backgroundColor: '#E2E8F0',
  },
  details: {
    flex: 1,
    marginHorizontal: 12,
  },
  name: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0F172A',
  },
  packSize: {
    marginTop: 2,
    fontSize: 12,
    color: '#64748B',
  },
  unitLine: {
    marginTop: 4,
    fontSize: 13,
    color: '#475569',
  },
  lineTotal: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#CBD5E1',
  },
  totalLabel: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0F172A',
  },
  totalAmount: {
    fontSize: 19,
    fontWeight: '800',
    color: '#16A34A',
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  emptyEmoji: {
    fontSize: 44,
    marginBottom: 8,
  },
  startButton: {
    marginTop: 20,
    backgroundColor: '#16A34A',
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  startButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
