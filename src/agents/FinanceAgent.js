// Finance Agent - Monitors real profit, cost structures, commission rates, and predicts margins
export const FinanceAgent = {
  name: 'Finance Agent V5',

  projectGrowth(ordersToday, ticket, roas, targetDays = 30) {
    const dailyRevenue = ordersToday * ticket;
    const projectedRevenue = dailyRevenue * targetDays;
    // Estimate ad spend from ROAS
    const projectedAdSpend = projectedRevenue / roas;
    const commissions = projectedRevenue * 0.19; // 19% standard streetwear channel rate
    const cogs = ordersToday * 18.00 * targetDays; // avg R$ 18.00 cost per item
    const netProfit = projectedRevenue - projectedAdSpend - commissions - cogs;

    return {
      projectedRevenue,
      projectedAdSpend,
      netProfit,
      roi: (netProfit / (projectedAdSpend + cogs)) * 100
    };
  },

  getStrategicAdvice(marginPercent) {
    if (marginPercent >= 25) {
      return {
        status: 'high_viability',
        message: 'Excelente margem operacional! Produto altamente viável para escala agressiva de tráfego pago.'
      };
    } else if (marginPercent >= 12) {
      return {
        status: 'moderate_margin',
        message: 'Margem de lucro dentro da média. Monitore de perto o CPA de anúncios para evitar corrosão do caixa.'
      };
    } else {
      return {
        status: 'loss_warning',
        message: 'Aviso crítico! A margem operacional está excessivamente baixa. Eleve o preço sugerido ou negocie o COGS.'
      };
    }
  }
};
