"use client";

import { useState, useEffect } from "react";
import { CartItem } from "../types";

export function useCart() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedCart = localStorage.getItem("qbu_cart");
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error("Failed to parse cart", e);
      }
    }
    setIsLoaded(true);
  }, []);

  const saveCart = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem("qbu_cart", JSON.stringify(newCart));
  };

  const addItem = (item: CartItem) => {
    const existing = cart.find(c => c.productId === item.productId);
    if (existing) {
      saveCart(cart.map(c => c.productId === item.productId ? { ...c, quantity: c.quantity + 1 } : c));
    } else {
      saveCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const removeItem = (productId: string) => {
    const existing = cart.find(c => c.productId === productId);
    if (existing && existing.quantity > 1) {
      saveCart(cart.map(c => c.productId === productId ? { ...c, quantity: c.quantity - 1 } : c));
    } else {
      saveCart(cart.filter(c => c.productId !== productId));
    }
  };

  const clearCart = () => {
    saveCart([]);
  };

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return { cart, isLoaded, addItem, removeItem, clearCart, total };
}
