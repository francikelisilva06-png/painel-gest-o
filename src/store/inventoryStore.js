import { create } from 'zustand';

export const useInventoryStore = create((set) => ({
  products: [
    { name: 'Camiseta Streetwear Heavy Black', category: 'Camisetas', stock: 12, cost: 15.00, price: 59.90, sales: 142, channel: 'Shopee Conta 1', roas: 4.2, cpa: 10.80 },
    { name: 'Bermuda Cargo Heavy Cotton', category: 'Bermudas', stock: 48, cost: 22.00, price: 79.90, sales: 84, channel: 'Shopee Conta 2', roas: 4.8, cpa: 9.50 },
    { name: 'Moletom Oversized Acid Wash', category: 'Moletons', stock: 8, cost: 38.00, price: 129.90, sales: 32, channel: 'Shopee Conta 3', roas: 1.8, cpa: 22.40 },
    { name: 'Camiseta Acid Wash Purple Haze', category: 'Camisetas', stock: 60, cost: 16.00, price: 59.90, sales: 110, channel: 'TikTok Shop', roas: 3.6, cpa: 11.90 }
  ],

  restockProduct: (name, qty) => set((state) => ({
    products: state.products.map((p) => 
      p.name === name ? { ...p, stock: p.stock + qty } : p
    )
  })),

  addProduct: (product) => set((state) => ({
    products: [...state.products, product]
  }))
}));
