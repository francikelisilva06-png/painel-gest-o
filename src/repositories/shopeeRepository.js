// Shopee Repository - Handles data operations for Shopee Accounts (1, 2, 3)
export const shopeeRepository = {
  getAccountsData() {
    const data = localStorage.getItem('shopee_accounts_data');
    if (!data) {
      const initial = {
        'Shopee Conta 1': {
          orders: 22,
          revenue: 1317.80,
          profit: 176.00,
          roas: 3.8,
          ctr: 2.9,
          cpa: 11.20,
          conversion: 2.3,
          ticket: 59.90,
          adSpend: 346.00,
          status: 'online'
        },
        'Shopee Conta 2': {
          orders: 14,
          revenue: 1118.60,
          profit: 112.00,
          roas: 4.8,
          ctr: 3.1,
          cpa: 9.50,
          conversion: 2.5,
          ticket: 79.90,
          adSpend: 233.00,
          status: 'online'
        },
        'Shopee Conta 3': {
          orders: 8,
          revenue: 1039.20,
          profit: 64.00,
          roas: 1.8,
          ctr: 1.9,
          cpa: 22.40,
          conversion: 1.2,
          ticket: 129.90,
          adSpend: 577.00,
          status: 'delayed'
        }
      };
      localStorage.setItem('shopee_accounts_data', JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(data);
  },

  saveAccountsData(data) {
    localStorage.setItem('shopee_accounts_data', JSON.stringify(data));
  },

  updateAccountMetrics(accountName, metrics) {
    const data = this.getAccountsData();
    if (data[accountName]) {
      data[accountName] = { ...data[accountName], ...metrics };
      this.saveAccountsData(data);
    }
  }
};
