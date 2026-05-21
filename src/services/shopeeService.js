import { shopeeRepository } from '../repositories/shopeeRepository';

export const shopeeService = {
  fetchAccounts() {
    return shopeeRepository.getAccountsData();
  },

  updateAccountBudget(accountName, campaignId, newBudget) {
    // Simulated remote API patch to Shopee Open Platform
    console.log(`[Shopee Service] API PATCH /v2/marketing/campaign: ${accountName} -> Campaign ${campaignId} budget updated to R$ ${newBudget}`);
    
    // In a real database/API, we would update the campaign state.
    // The store handles the active campaigns, but repository tracks overall account metrics
    const accounts = shopeeRepository.getAccountsData();
    if (accounts[accountName]) {
      accounts[accountName].adSpend += (newBudget - 80.00); // Simulate spend shift delta
      shopeeRepository.saveAccountsData(accounts);
    }
    return true;
  },

  triggerSync(accountName) {
    const latency = Math.floor(Math.random() * 30) + 15; // 15ms to 45ms
    const accounts = shopeeRepository.getAccountsData();
    if (accounts[accountName]) {
      accounts[accountName].status = 'online';
      shopeeRepository.saveAccountsData(accounts);
    }
    return {
      success: true,
      latency: `${latency}ms`,
      timestamp: new Date().toLocaleTimeString()
    };
  }
};
