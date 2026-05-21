// TikTok Repository - Handles data operations for TikTok Shop
export const tiktokRepository = {
  getAccountData() {
    const data = localStorage.getItem('tiktok_shop_data');
    if (!data) {
      const initial = {
        orders: 31,
        revenue: 2166.90,
        profit: 248.00,
        roas: 3.6,
        ctr: 3.4,
        cpa: 11.90,
        conversion: 2.8,
        ticket: 69.90,
        adSpend: 601.00,
        status: 'online'
      };
      localStorage.setItem('tiktok_shop_data', JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(data);
  },

  saveAccountData(data) {
    localStorage.setItem('tiktok_shop_data', JSON.stringify(data));
  },

  updateMetrics(metrics) {
    const data = this.getAccountData();
    const updated = { ...data, ...metrics };
    this.saveAccountData(updated);
    return updated;
  }
};
