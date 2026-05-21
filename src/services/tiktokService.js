import { tiktokRepository } from '../repositories/tiktokRepository';

export const tiktokService = {
  fetchAccount() {
    return tiktokRepository.getAccountData();
  },

  updateBudget(newBudget) {
    console.log(`[TikTok Service] API POST /api/v1/ads/budget: Updated to R$ ${newBudget}`);
    const data = tiktokRepository.getAccountData();
    data.adSpend += (newBudget - 120.00); // delta
    tiktokRepository.saveAccountData(data);
    return true;
  },

  triggerSync() {
    const latency = Math.floor(Math.random() * 20) + 25; // 25-45ms
    const data = tiktokRepository.getAccountData();
    data.status = 'online';
    tiktokRepository.saveAccountData(data);
    return {
      success: true,
      latency: `${latency}ms`,
      timestamp: new Date().toLocaleTimeString()
    };
  }
};
