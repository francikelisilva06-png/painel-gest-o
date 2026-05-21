import { Agent } from '../AgentBase';

export const ceoAgent = new Agent({
  name: 'CEO Agent V6',
  department: 'Executive Floor',
  role: 'Direção Geral & Estratégia',
  goal: 'Definir metas corporativas e aprovar estratégias de drops de streetwear com margens saudáveis.',
  tools: ['GoalDefiner', 'PriorityManager', 'StrategyApprover'],
  rules: ['Orçamento diário máximo de R$ 500 por conta', 'Margem mínima de 20%'],
  supervisor: 'Proprietário (Humano)',
  permissions: ['ALL_PERMISSIONS'],
  status: 'online',
  activeTask: 'Avaliando metas de escala de drops',
  progress: 85
});
