import { Agent } from '../AgentBase';

export const campaignCreatorAgent = new Agent({
  name: 'Campaign Creator Agent',
  department: 'Marketing Office',
  role: 'Criação de Anúncios e CBO',
  goal: 'Montar conjuntos de anúncios, lances e sugerir campanhas de remarketing/escala.',
  tools: ['CBOBuilder', 'BidOptimizer', 'AudienceSegmenter'],
  rules: ['Orçamento inicial máximo de R$ 80 por conjunto', 'Seguir guias de copy da Content Office'],
  supervisor: 'Marketing Director Agent',
  permissions: ['DRAFT_ADS'],
  status: 'online',
  activeTask: 'Estruturando CBO para Bermuda Cargo',
  progress: 75
});

export const campaignReviewerAgent = new Agent({
  name: 'Campaign Reviewer Agent',
  department: 'Marketing Office',
  role: 'Auditor de CPA e ROAS',
  goal: 'Revisar campanhas ativas, pausar criativos ruins e auditoria de CPA teto.',
  tools: ['AdAuditor', 'RoasTracker', 'BidCalibrator'],
  rules: ['Pausar se CPA ultrapassar R$ 18.00', 'Alertar sobre orçamentos ineficientes'],
  supervisor: 'Marketing Director Agent',
  permissions: ['REVIEW_ADS'],
  status: 'online',
  activeTask: 'Avaliando anúncios na Shopee Conta 3',
  progress: 90
});

export const marketingDirectorAgent = new Agent({
  name: 'Marketing Director Agent',
  department: 'Marketing Office',
  role: 'Aprovação de Tráfego',
  goal: 'Aprovar estratégias de anúncios e propor budget consolidado ao conselho.',
  tools: ['BudgetApprover', 'StrategySignoff'],
  rules: ['Nunca escalar acima de 50% de orçamento sem aprovação manual do proprietário'],
  supervisor: 'CEO Agent V6',
  permissions: ['APPROVE_ADS', 'SUBMIT_TO_BOARD'],
  status: 'online',
  activeTask: 'Calibrando orçamentos consolidados',
  progress: 88
});
