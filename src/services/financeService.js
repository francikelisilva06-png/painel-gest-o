export const financeService = {
  calculateBreakEven(cogs, commissionRate, targetCpa) {
    // Math logic for Break-Even: Price at which profit is exactly 0
    // formula: Price - Cogs - (Price * (commissionRate/100)) - targetCpa = 0
    // Price * (1 - commissionRate/100) = Cogs + targetCpa
    // Price = (Cogs + targetCpa) / (1 - commissionRate/100)
    const factor = 1 - (commissionRate / 100);
    if (factor <= 0) return 0;
    return (cogs + targetCpa) / factor;
  },

  calculateProfitMargin(retailPrice, cogs, commissionRate, cpa) {
    const commissionAmount = retailPrice * (commissionRate / 100);
    const netProfit = retailPrice - cogs - commissionAmount - cpa;
    const marginPercent = (netProfit / retailPrice) * 100;
    return {
      netProfit,
      marginPercent
    };
  },

  detectFinancialLeaks(campaigns, roasThreshold, cpaThreshold) {
    const leaks = [];
    campaigns.forEach(c => {
      if (c.roas < roasThreshold) {
        leaks.push({
          campaignId: c.id,
          campaignName: c.name,
          channel: c.channel,
          type: 'LOW_ROAS',
          severity: 'Critical',
          message: `ROAS de ${c.roas}x está abaixo do mínimo exigido de ${roasThreshold}x.`
        });
      }
      if (c.cpa > cpaThreshold) {
        leaks.push({
          campaignId: c.id,
          campaignName: c.name,
          channel: c.channel,
          type: 'HIGH_CPA',
          severity: 'Warning',
          message: `CPA de R$ ${c.cpa.toFixed(2)} excede o limite estipulado de R$ ${cpaThreshold.toFixed(2)}.`
        });
      }
    });
    return leaks;
  }
};
