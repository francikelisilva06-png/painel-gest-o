import { create } from 'zustand';

export const useAdsStore = create((set) => ({
  campaigns: [
    { id: 1, name: 'Camiseta Streetwear Heavy Scale', channel: 'Shopee Conta 1', budget: 80.00, status: 'active', ctr: 2.5, cpa: 13.20, roas: 3.1 },
    { id: 2, name: 'Bermuda Cargo Otimizada', channel: 'Shopee Conta 2', budget: 60.00, status: 'active', ctr: 3.1, cpa: 10.80, roas: 4.2 },
    { id: 3, name: 'Moletom Acid Wash Inverno', channel: 'Shopee Conta 3', budget: 45.00, status: 'active', ctr: 2.2, cpa: 15.50, roas: 2.9 },
    { id: 4, name: 'TikTok Shop Livestream Special', channel: 'TikTok Shop', budget: 120.00, status: 'active', ctr: 3.4, cpa: 11.90, roas: 3.6 }
  ],
  adSpend: 225.00,
  roas: 3.4,
  ctr: 2.8,
  cpa: 12.50,

  setAdMetrics: (metrics) => set((state) => ({ ...state, ...metrics })),
  
  updateCampaignBudget: (id, newBudget) => set((state) => ({
    campaigns: state.campaigns.map((c) => 
      c.id === id ? { ...c, budget: newBudget } : c
    )
  })),

  toggleCampaignStatus: (id) => set((state) => ({
    campaigns: state.campaigns.map((c) => 
      c.id === id ? { ...c, status: c.status === 'active' ? 'paused' : 'active' } : c
    )
  })),

  addCampaign: (newCampaign) => set((state) => ({
    campaigns: [newCampaign, ...state.campaigns]
  }))
}));
