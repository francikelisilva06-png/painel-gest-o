// Metrics Repository - Consolidated business telemetry
export const metricsRepository = {
  getGlobalMetrics() {
    const data = localStorage.getItem('global_business_metrics');
    if (!data) {
      const initial = {
        ordersToday: 75,
        profitToday: 600.00,
        revenueToday: 5642.50,
        roas: 3.52,
        ctr: 2.85,
        cpa: 12.80,
        conversion: 2.24,
        ticket: 75.23,
        adSpend: 1603.00,
        targetRoas: 3.5,
        targetCpa: 12.00,
        minMargin: 20.0 // in percentage
      };
      localStorage.setItem('global_business_metrics', JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(data);
  },

  saveGlobalMetrics(metrics) {
    localStorage.setItem('global_business_metrics', JSON.stringify(metrics));
  },

  updateGlobalMetrics(updates) {
    const data = this.getGlobalMetrics();
    const updated = { ...data, ...updates };
    this.saveGlobalMetrics(updated);
    return updated;
  }
};
