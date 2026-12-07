import { createContext, ReactNode, useState } from "react";

import { CartItem } from "@/types/cart";
import { Product } from "@/types/product";

type CartContextType = {
  cartItems: CartItem[];
  addToCart: (product: Product) => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

type CartProviderProps = {
  children: ReactNode;
};

export const CartProvider = ({ children }: CartProviderProps) => {
  //
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // addToCart - Add Product in CartItems
  // Increase the quantity of the same Product if added do not add it fresh
  // Add New product if a new Item is clicked
  // keep a count of units added
  // On going down from quantity 1 remove the product
  // aslo maintain keep the list synced

  const addToCart = (product: Product) => {
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.product.id === product.id);

      if (existingItem) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, count: item.count + 1 }
            : item,
        );
      }

      // New product

      return [...prev, { product, count: 1 }];
    });
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart }}>
      {children}
    </CartContext.Provider>
  );
};
