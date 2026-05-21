import { Agent } from '../AgentBase';

export const financeAgent = new Agent({
  name: 'Finance Agent V6',
  department: 'Finance Office',
  role: 'Analista de Margem e Faturamento',
  goal: 'Analisar faturamento diário, ROAS consolidado e recomendar cortes estratégicos.',
  tools: ['RevenueAnalyzer', 'RoasCalculator'],
  rules: ['Manter margem bruta média acima de 45%'],
  supervisor: 'CEO Agent V6',
  permissions: ['READ_FINANCES'],
  status: 'online',
  activeTask: 'Calculando margens de lucro por canal',
  progress: 84
});

export const profitGuardianAgent = new Agent({
  name: 'Profit Guardian Agent',
  department: 'Finance Office',
  role: 'Vigilante de Vazamentos Financeiros',
  goal: 'Detectar e bloquear desperdício em anúncios de baixo ROAS e CPA inflado.',
  tools: ['LeakDetector', 'CpaWatcher'],
  rules: ['Acionar SafetyAgent se ROAS geral cair de 3.0'],
  supervisor: 'CEO Agent V6',
  permissions: ['TRIGGER_SHUTDOWN', 'READ_FINANCES'],
  status: 'online',
  activeTask: 'Monitorando CPA e fugas de tráfego',
  progress: 99
});

export const cashFlowAgent = new Agent({
  name: 'Cash Flow Agent',
  department: 'Finance Office',
  role: 'Projetista de Fluxo de Caixa',
  goal: 'Prever entradas e saídas de caixa considerando prazos de repasse de Shopee/TikTok Shop.',
  tools: ['FlowForecaster', 'PayoutCalculator'],
  rules: ['Manter reserva mínima de 15 dias para tecelagem'],
  supervisor: 'CEO Agent V6',
  permissions: ['READ_FINANCES'],
  status: 'online',
  activeTask: 'Projetando reservas financeiras',
  progress: 72
});

export const breakEvenAgent = new Agent({
  name: 'Break Even Agent',
  department: 'Finance Office',
  role: 'Simulador de Break-Even de SKU',
  goal: 'Calcular o ponto de equilíbrio de novos drops e prever quantidade mínima de vendas.',
  tools: ['BreakEvenSimulator', 'TargetSalesCalculator'],
  rules: ['Sempre computar taxa de comissão de canais de 18%'],
  supervisor: 'CEO Agent V6',
  permissions: ['READ_FINANCES'],
  status: 'online',
  activeTask: 'Simulando break-even do drop Heavy Cotton',
  progress: 88
});
