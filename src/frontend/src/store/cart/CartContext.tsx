import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import type { CartItem } from './types';
import { loadCart, saveCart, clearCart as clearCartStorage } from './cartStorage';

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  total: number;
  addItem: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void;
  removeItem: (productSlug: string) => void;
  updateQuantity: (productSlug: string, quantity: number) => void;
  clearCart: () => void;
  buyNow: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void;
  buyNowItems: CartItem[];
  clearBuyNow: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [buyNowItems, setBuyNowItems] = useState<CartItem[]>([]);

  useEffect(() => {
    setItems(loadCart());
  }, []);

  useEffect(() => {
    saveCart(items);
  }, [items]);

  const addItem = useCallback((item: Omit<CartItem, 'quantity'>, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.productSlug === item.productSlug);
      if (existing) {
        return prev.map((i) =>
          i.productSlug === item.productSlug ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [...prev, { ...item, quantity }];
    });
  }, []);

  const removeItem = useCallback((productSlug: string) => {
    setItems((prev) => prev.filter((i) => i.productSlug !== productSlug));
  }, []);

  const updateQuantity = useCallback((productSlug: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productSlug);
      return;
    }
    setItems((prev) => prev.map((i) => (i.productSlug === productSlug ? { ...i, quantity } : i)));
  }, [removeItem]);

  const clearCart = useCallback(() => {
    setItems([]);
    clearCartStorage();
  }, []);

  const buyNow = useCallback((item: Omit<CartItem, 'quantity'>, quantity = 1) => {
    setBuyNowItems([{ ...item, quantity }]);
  }, []);

  const clearBuyNow = useCallback(() => {
    setBuyNowItems([]);
  }, []);

  const itemCount = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items]);
  const subtotal = useMemo(() => items.reduce((sum, item) => sum + item.pricePerUnit * item.quantity, 0), [items]);
  const total = subtotal;

  const value = useMemo(
    () => ({
      items,
      itemCount,
      subtotal,
      total,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      buyNow,
      buyNowItems,
      clearBuyNow,
    }),
    [items, itemCount, subtotal, total, addItem, removeItem, updateQuantity, clearCart, buyNow, buyNowItems, clearBuyNow]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}
