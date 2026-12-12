import type { Product } from './product';

// count = number of packs selected (product.quantity is the pack size).
export type CartItem = {
  product: Product;
  count: number;
};
