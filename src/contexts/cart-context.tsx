'use client';

import { createContext, useContext, ReactNode, useMemo } from 'react';
import type { CartItem, Product } from '@/lib/types';
import { useProducts } from './product-context';
import { useLocalStorage } from '@/hooks/use-local-storage';

interface CartContextType {
  cartItems: (CartItem & { product: Product | undefined })[];
  addToCart: (productId: string, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItemsData, setCartItemsData] = useLocalStorage<CartItem[]>('cart-items', []);
  const { products } = useProducts();

  const cartItems = useMemo(() => {
    return cartItemsData.map(item => ({
      ...item,
      product: products.find(p => p.id === item.id)
    }));
  }, [cartItemsData, products]);

  const cartCount = useMemo(() => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  }, [cartItems]);

  const cartTotal = useMemo(() => {
    return cartItems.reduce((total, item) => {
      return total + (item.product?.price || 0) * item.quantity;
    }, 0);
  }, [cartItems]);

  const addToCart = (productId: string, quantity: number = 1) => {
    setCartItemsData(prevItems => {
      const existingItem = prevItems.find(item => item.id === productId);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === productId ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prevItems, { id: productId, quantity }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCartItemsData(prevItems => prevItems.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCartItemsData(prevItems =>
      prevItems.map(item => (item.id === productId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCartItemsData([]);
  };

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartCount,
    cartTotal,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
