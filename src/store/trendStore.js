import { create } from 'zustand';

export const useTrendStore = create((set) => ({
  trends: [
    { hashtag: '#streetwearbrasil', volume: '142K clipes', status: 'CRESCENTE', channel: 'TikTok', correlation: 'Moletom Oversized', speed: '+45%' },
    { hashtag: '#grungeaesthetic', volume: '89K clipes', status: 'PICO', channel: 'TikTok', correlation: 'Camiseta Acid Wash', speed: '+12%' },
    { hashtag: '#corteheavycotton', volume: '60K clipes', status: 'ESTÁVEL', channel: 'Shopee', correlation: 'Bermuda Cargo', speed: '+5%' },
    { hashtag: '#oversizedvibes', volume: '210K clipes', status: 'EXPLOSIVO', channel: 'TikTok', correlation: 'Camiseta Streetwear', speed: '+89%' }
  ],
  viralProducts: [
    { name: 'Moletom Vintage Wash', style: 'Retro Oversized', demand: 'Muito Alta' },
    { name: 'Tee Estonada Sand', style: 'Boxy Heavyweight', demand: 'Alta' }
  ]
}));
