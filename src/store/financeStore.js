import { create } from 'zustand';

export const useFinanceStore = create((set) => ({
  ordersToday: 18,
  profitToday: 144.00, // 18 orders * R$ 8.00 base profit
  revenueToday: 1078.20, // 18 orders * R$ 59.90 average
  ticket: 59.90,
  conversion: 2.1,
  
  // Scenarios simulation and Profit Guardian
  targetRoas: 3.5,
  targetMargin: 20.0, // %
  financialLeaks: [],

  incrementOrders: (count = 1, price = 59.90, profit = 8.00) => set((state) => ({
    ordersToday: state.ordersToday + count,
    revenueToday: state.revenueToday + (count * price),
    profitToday: state.profitToday + (count * profit)
  })),

  setStrategicSettings: (data) => set({
    targetRoas: data.targetRoas,
    targetMargin: data.targetMargin
  }),

  setFinancialLeaks: (leaks) => set({ financialLeaks: leaks })
}));
