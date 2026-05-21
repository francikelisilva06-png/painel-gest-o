export const inventoryService = {
  calculateStockRunway(stock, averageDailySales) {
    if (averageDailySales <= 0) return Infinity;
    return Math.ceil(stock / averageDailySales); // Returns days remaining
  },

  predictRequiredRestock(runwayDays, leadTimeDays = 7, targetDaysOfCover = 30, averageDailySales) {
    if (runwayDays > leadTimeDays + 3) {
      return { action: 'MONITOR', qty: 0 };
    }
    // Calculate required stock to cover next 30 days
    const requiredQty = Math.ceil(averageDailySales * targetDaysOfCover);
    return {
      action: runwayDays <= leadTimeDays ? 'CRITICAL_ORDER' : 'REORDER',
      qty: requiredQty
    };
  }
};
