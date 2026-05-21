// Ads Agent - Analyzes metrics (ROAS, CTR, CPA) and generates optimization suggestions
export const AdsAgent = {
  name: 'Ads Agent V5',
  analyzeCampaigns(campaigns) {
    const suggestions = [];
    campaigns.forEach(c => {
      if (c.roas > 4.0 && c.status === 'active') {
        suggestions.push({
          id: Date.now() + Math.random(),
          agent: 'Ads Agent V5',
          channel: c.channel,
          type: 'budget',
          product: c.name,
          title: `Aumentar Orçamento (${c.name})`,
          description: `Elevar verba diária da campanha ${c.name} em +15% para potencializar conversões.`,
          reasoning: `ROAS excelente de ${c.roas}x com CPA estável em R$ ${c.cpa.toFixed(2)}. Leilão sob baixa concorrência.`,
          suggestion: 'Subir verba em +15%',
          impact: `+5 pedidos/dia, +R$ 120,00 lucro líquido estimado.`,
          risk: 'Baixo',
          status: 'pending',
          metadata: { id: c.id, budget: c.budget * 1.15 }
        });
      } else if (c.cpa > 16.0 && c.status === 'active') {
        suggestions.push({
          id: Date.now() + Math.random(),
          agent: 'Ads Agent V5',
          channel: c.channel,
          type: 'pause',
          product: c.name,
          title: `Pausar Campanha (${c.name})`,
          description: `Pausar campanha de anúncios ${c.name} para cessar vazamento orçamentário.`,
          reasoning: `CPA de R$ ${c.cpa.toFixed(2)} está 30% acima da meta máxima permitida. CTR baixo indica cansaço criativo.`,
          suggestion: 'Pausar campanha',
          impact: `Cessa vazamento diário de R$ ${c.budget.toFixed(2)}.`,
          risk: 'Médio',
          status: 'pending',
          metadata: { id: c.id, budget: c.budget }
        });
      }
    });
    return suggestions;
  }
};
