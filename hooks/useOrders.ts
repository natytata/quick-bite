"use client";

import { useState, useEffect } from 'react';
import { Order, OrderStatus } from '../types';

export function useOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const load = () => {
      const saved = localStorage.getItem('qbu_orders');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          setOrders(prev => JSON.stringify(prev) === saved ? prev : parsed);
        } catch (e) {}
      } else {
        setOrders([]);
      }
      setIsLoaded(true);
    };
    load();
    const interval = setInterval(load, 2000);
    return () => clearInterval(interval);
  }, []);

  const saveOrders = (newOrders: Order[]) => {
    setOrders(newOrders);
    localStorage.setItem('qbu_orders', JSON.stringify(newOrders));
  };

  const addOrder = (order: Order) => {
    setOrders(prev => {
      const updated = [...prev, order];
      localStorage.setItem('qbu_orders', JSON.stringify(updated));
      return updated;
    });
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev => {
      const updated = prev.map(o => o.id === orderId ? { ...o, status } : o);
      localStorage.setItem('qbu_orders', JSON.stringify(updated));
      return updated;
    });
  };

  const deleteOrder = (orderId: string) => {
    setOrders(prev => {
      const updated = prev.filter(o => o.id !== orderId);
      localStorage.setItem('qbu_orders', JSON.stringify(updated));
      return updated;
    });
  };

  return { orders, isLoaded, addOrder, updateOrderStatus, deleteOrder };
}
