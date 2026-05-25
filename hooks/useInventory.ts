"use client";

import { useState, useEffect } from 'react';
import { Product } from '../types';
import { initialProducts } from '../data/products';

export function useInventory() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const load = () => {
      const saved = localStorage.getItem('qbu_inventory_v12');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          setProducts(prev => JSON.stringify(prev) === saved ? prev : parsed);
        } catch {
          setProducts(initialProducts);
        }
      } else {
        setProducts(initialProducts);
        localStorage.setItem('qbu_inventory_v10', JSON.stringify(initialProducts));
      }
      setIsLoaded(true);
    };
    load();
    const interval = setInterval(load, 2000);
    return () => clearInterval(interval);
  }, []);

  const updateStock = (productId: string, newStock: number) => {
    setProducts(prev => {
      const newProducts = prev.map(p => p.id === productId ? { ...p, stock: newStock } : p);
      localStorage.setItem('qbu_inventory_v10', JSON.stringify(newProducts));
      return newProducts;
    });
  };

  const setAllProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    localStorage.setItem('qbu_inventory_v10', JSON.stringify(newProducts));
  };

  return { products, isLoaded, updateStock, setProducts: setAllProducts };
}
