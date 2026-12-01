import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Order } from '../types';

interface OrdersState {
  orders: Order[];
  create: (items: CartItem[], total: number) => Order;
}

export const useOrdersStore = create<OrdersState>()(
  persist(
    (set) => ({
      orders: [],
      create: (items, total) => {
        const order: Order = {
          id: `ORD-${Date.now()}`,
          items,
          total,
          createdAt: new Date().toISOString(),
          status: 'processing',
        };
        set((s) => ({ orders: [order, ...s.orders] }));
        return order;
      },
    }),
    { name: 'orders-storage' }
  )
);
