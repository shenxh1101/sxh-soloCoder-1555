import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Order, OrderStatus, ClothingType, MonthlyStats, STATUS_FLOW, CLOTHING_TYPES } from '@/types';
import { generateOrderId } from '@/utils/idGenerator';
import { formatDate, isOverdue, isSameMonth } from '@/utils/dateUtils';

interface OrderStore {
  orders: Order[];
  addOrder: (order: Omit<Order, 'id' | 'receivedDate' | 'status' | 'isPickedUp'>) => Order;
  updateOrderStatus: (id: string, status: OrderStatus) => void;
  advanceOrderStatus: (id: string) => void;
  markAsPickedUp: (id: string) => void;
  getOrderById: (id: string) => Order | undefined;
  getOrdersByStatus: (status: OrderStatus) => Order[];
  getOverdueOrders: () => Order[];
  getMonthlyStats: (year: number, month: number) => MonthlyStats;
  getTodayOrdersCount: () => number;
  getReadyCount: () => number;
  getOverdueCount: () => number;
}

const initialStatusCounts = () => ({
  received: 0,
  washing: 0,
  ironing: 0,
  inspecting: 0,
  ready: 0,
  completed: 0,
});

const initialClothingTypeCounts = () => {
  const counts = {} as Record<ClothingType, number>;
  CLOTHING_TYPES.forEach((type) => {
    counts[type] = 0;
  });
  return counts;
};

export const useOrderStore = create<OrderStore>()(
  persist(
    (set, get) => ({
      orders: [],

      addOrder: (orderData) => {
        const newOrder: Order = {
          ...orderData,
          id: generateOrderId(),
          receivedDate: formatDate(new Date()),
          status: 'received',
          isPickedUp: false,
        };
        set((state) => ({
          orders: [newOrder, ...state.orders],
        }));
        return newOrder;
      },

      updateOrderStatus: (id, status) => {
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === id ? { ...order, status } : order
          ),
        }));
      },

      advanceOrderStatus: (id) => {
        set((state) => ({
          orders: state.orders.map((order) => {
            if (order.id !== id) return order;
            const currentIndex = STATUS_FLOW.indexOf(order.status);
            if (currentIndex < STATUS_FLOW.length - 1) {
              const nextStatus = STATUS_FLOW[currentIndex + 1];
              const updates: Partial<Order> = { status: nextStatus };
              if (nextStatus === 'completed') {
                updates.completedDate = formatDate(new Date());
                updates.isPickedUp = true;
              }
              return { ...order, ...updates };
            }
            return order;
          }),
        }));
      },

      markAsPickedUp: (id) => {
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === id
              ? { ...order, status: 'completed', isPickedUp: true, completedDate: formatDate(new Date()) }
              : order
          ),
        }));
      },

      getOrderById: (id) => {
        return get().orders.find((order) => order.id === id);
      },

      getOrdersByStatus: (status) => {
        return get().orders.filter((order) => order.status === status);
      },

      getOverdueOrders: () => {
        return get().orders.filter(
          (order) => !order.isPickedUp && order.status !== 'completed' && isOverdue(order.pickupDate)
        );
      },

      getMonthlyStats: (year, month) => {
        const monthOrders = get().orders.filter((order) =>
          isSameMonth(order.receivedDate, year, month)
        );

        const stats: MonthlyStats = {
          totalOrders: monthOrders.length,
          totalRevenue: monthOrders.reduce((sum, order) => sum + order.price, 0),
          clothingTypeCounts: initialClothingTypeCounts(),
          statusCounts: initialStatusCounts(),
        };

        monthOrders.forEach((order) => {
          stats.clothingTypeCounts[order.clothingType]++;
          stats.statusCounts[order.status]++;
        });

        return stats;
      },

      getTodayOrdersCount: () => {
        const today = formatDate(new Date());
        return get().orders.filter((order) => order.receivedDate === today).length;
      },

      getReadyCount: () => {
        return get().orders.filter((order) => order.status === 'ready').length;
      },

      getOverdueCount: () => {
        return get().getOverdueOrders().length;
      },
    }),
    {
      name: 'dry-cleaning-orders',
    }
  )
);
