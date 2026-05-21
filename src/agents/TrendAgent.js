// Trend Agent - Monitors social media triggers, hashtags and maps opportunities
export const TrendAgent = {
  name: 'Trend Agent V5',

  mapTrendsToInventory(trends, inventory) {
    const opportunities = [];
    trends.forEach(t => {
      // Find matching items by category keyword in trend correlation
      const correlatedItem = inventory.find(p => 
        p.category.toLowerCase().includes(t.correlation.toLowerCase().split(' ')[0])
      );

      if (correlatedItem && t.status === 'EXPLOSIVO') {
        opportunities.push({
          id: Date.now() + Math.random(),
          hashtag: t.hashtag,
          productName: correlatedItem.name,
          reasoning: `A hashtag viral ${t.hashtag} tem alta correlação de estética com seu item ${correlatedItem.name}.`,
          action: 'INCREASE_ADS',
          message: `Oportunidade de alavancar o ROAS de anúncios direcionados ao público da hashtag ${t.hashtag}.`
        });
      }
    });
    return opportunities;
  }
};
