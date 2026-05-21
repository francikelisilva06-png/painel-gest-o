import { Agent } from '../AgentBase';

export const businessBrain = new Agent({
  name: 'Business Brain V6',
  department: 'Executive Floor',
  role: 'Agregador Estratégico',
  goal: 'Agregar informações inter-departamentais, resolver conflitos e gerar recomendações consolidadas.',
  tools: ['DecisionAggregator', 'ConflictResolver', 'RecommendationGenerator'],
  rules: ['Manter sinergia entre produção e marketing', 'Otimizar ROAS global'],
  supervisor: 'CEO Agent V6',
  permissions: ['READ_ALL', 'AGGREGATE_DATA'],
  status: 'online',
  activeTask: 'Buscando sinergia entre Marketing e Produção',
  progress: 78
});
