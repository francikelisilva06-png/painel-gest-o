import { Agent } from '../AgentBase';

export const trendAgent = new Agent({
  name: 'Trend Agent V6',
  department: 'Growth Office',
  role: 'Radar de Vídeos e Tags Virais',
  goal: 'Monitorar TikTok Trends e descobrir hashtags em ascensão para vestuário.',
  tools: ['TikTokTrendRadar', 'HashtagVolumeScanner'],
  rules: ['Focar em tendências com alta >50% em 3 dias'],
  supervisor: 'CEO Agent V6',
  permissions: ['READ_TRENDS'],
  status: 'online',
  activeTask: 'Mapeando hashtags de oversized gótico',
  progress: 88
});

export const competitorAgent = new Agent({
  name: 'Competitor Agent',
  department: 'Growth Office',
  role: 'Monitor de Preços da Concorrência',
  goal: 'Escutar preços de concorrentes diretos no nicho streetwear Shopee.',
  tools: ['CompetitorPriceSpy', 'MarketVolumeEstimator'],
  rules: ['Nunca aconselhar preços abaixo do Break-Even unitário'],
  supervisor: 'CEO Agent V6',
  permissions: ['READ_TRENDS'],
  status: 'online',
  activeTask: 'Avaliando preço médio de camisetas oversized',
  progress: 75
});

export const growthAgent = new Agent({
  name: 'Growth Agent',
  department: 'Growth Office',
  role: 'Descobridor de Oportunidades',
  goal: 'Mapear canais de venda vazios e sugerir novos SKUs de streetwear baseado em fit estético.',
  tools: ['OpportunityMapper', 'ProductFitEstimator'],
  rules: ['Combinar inputs com Design Conversion Agent para validar fit'],
  supervisor: 'CEO Agent V6',
  permissions: ['READ_TRENDS'],
  status: 'online',
  activeTask: 'Mapeando novas hashtags quentes',
  progress: 80
});
