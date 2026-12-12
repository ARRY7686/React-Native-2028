import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useCart } from '@/context/CartContext';

export default function FloatingCartBar() {
  const { totalItems, totalAmount } = useCart();

  // Hidden completely when the cart is empty.
  if (totalItems === 0) return null;

  const handleViewCart = () => {
    console.log('View Cart pressed'); // replaced by navigation to /cart
  };

  return (
    <View style={styles.bar}>
      <View>
        <Text style={styles.items}>
          {totalItems} {totalItems === 1 ? 'item' : 'items'}
        </Text>
        <Text style={styles.amount}>₹{totalAmount.toFixed(2)}</Text>
      </View>
      <Pressable
        style={styles.viewCart}
        onPress={handleViewCart}
        accessibilityRole="button"
        accessibilityLabel="View cart"
      >
        <Text style={styles.viewCartText}>View Cart ›</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 12,
    zIndex: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#16A34A',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    elevation: 6,
    shadowColor: '#000000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  items: {
    fontSize: 13,
    fontWeight: '600',
    color: '#DCFCE7',
  },
  amount: {
    marginTop: 2,
    fontSize: 17,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  viewCart: {
    paddingVertical: 8,
    paddingLeft: 12,
  },
  viewCartText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
