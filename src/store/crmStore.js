import { create } from 'zustand';

export const useCrmStore = create((set) => ({
  syncInterval: '15', // 15, 5, Real-Time, Manual
  connections: {
    'Shopee Conta 1': { status: 'connected', latency: '24ms', lastSync: 'Há 12 min' },
    'Shopee Conta 2': { status: 'connected', latency: '18ms', lastSync: 'Há 8 min' },
    'Shopee Conta 3': { status: 'connected', latency: '35ms', lastSync: 'Há 14 min' },
    'TikTok Shop': { status: 'connected', latency: '40ms', lastSync: 'Há 4 min' },
    'Instagram Shop': { status: 'disconnected', latency: '--', lastSync: '--' },
    'WhatsApp Business': { status: 'disconnected', latency: '--', lastSync: '--' }
  },
  syncLogs: [
    { id: 1, timestamp: '16:04:12', source: 'TikTok Shop', event: 'WebHook: Sincronização de estoque finalizada', status: 'success' },
    { id: 2, timestamp: '16:02:45', source: 'Shopee Conta 2', event: 'Fetch API: Atualização de métricas de anúncios', status: 'success' },
    { id: 3, timestamp: '16:00:10', source: 'Shopee Conta 1', event: 'API Push: Atualização de preço aprovado', status: 'success' }
  ],
  liveTicker: [
    { id: 1, timestamp: '16:05:40', product: 'Camiseta Streetwear Heavy Black', price: 59.90, channel: 'Shopee Conta 1', city: 'São Paulo - SP', status: 'completed' },
    { id: 2, timestamp: '16:03:12', product: 'Bermuda Cargo Heavy Cotton', price: 79.90, channel: 'Shopee Conta 2', city: 'Curitiba - PR', status: 'completed' },
    { id: 3, timestamp: '16:00:04', product: 'Camiseta Acid Wash Purple Haze', price: 59.90, channel: 'TikTok Shop', city: 'Belo Horizonte - MG', status: 'completed' }
  ],

  setSyncInterval: (interval) => set({ syncInterval: interval }),

  toggleConnection: (key) => set((state) => {
    const conn = state.connections[key];
    const newStatus = conn.status === 'connected' ? 'disconnected' : 'connected';
    return {
      connections: {
        ...state.connections,
        [key]: {
          ...conn,
          status: newStatus,
          lastSync: newStatus === 'connected' ? 'Agora mesmo' : '--',
          latency: newStatus === 'connected' ? '28ms' : '--'
        }
      }
    };
  }),

  pushSyncLog: (log) => set((state) => ({
    syncLogs: [log, ...state.syncLogs.slice(0, 14)]
  })),

  pushLiveOrder: (order) => set((state) => ({
    liveTicker: [order, ...state.liveTicker.slice(0, 15)]
  }))
}));
