'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { CartItem, Product } from '@/types';
import * as cartLib from '@/lib/cart';

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  total: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    setCart(cartLib.getCart());
  }, []);

  const addToCart = (product: Product, quantity: number = 1) => {
    const newCart = cartLib.addToCart(product, quantity);
    setCart(newCart);
  };

  const removeFromCart = (productId: string) => {
    const newCart = cartLib.removeFromCart(productId);
    setCart(newCart);
  };

  const updateQuantity = (productId: string, quantity: number) => {
    const newCart = cartLib.updateCartItemQuantity(productId, quantity);
    setCart(newCart);
  };

  const clearCart = () => {
    cartLib.clearCart();
    setCart([]);
  };

  const total = cartLib.getCartTotal(cart);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, total }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
