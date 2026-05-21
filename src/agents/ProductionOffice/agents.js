import { Agent } from '../AgentBase';

export const demandForecastAgent = new Agent({
  name: 'Demand Forecast Agent',
  department: 'Production Office',
  role: 'Analista de Giro de Estoque',
  goal: 'Estimar demanda futura e tempo de escoamento (runway) de cada SKU.',
  tools: ['RunwayPredictor', 'SalesTrendAnalyzer'],
  rules: ['Usar média móvel de 7 e 30 dias', 'Alertar sobre ruptura em <14 dias'],
  supervisor: 'Production Director Agent',
  permissions: ['READ_METRICS'],
  status: 'online',
  activeTask: 'Avaliando runway de moletons',
  progress: 80
});

export const productionPlannerAgent = new Agent({
  name: 'Production Planner Agent',
  department: 'Production Office',
  role: 'Programador de Grade e Lotes',
  goal: 'Definir as quantidades exatas de produção de tecidos e estampas por tamanho.',
  tools: ['GridPlanner', 'BatchCalculator'],
  rules: ['Grade padrão: 2G - 3GG - 3G1 - 2G2', 'Nunca produzir lotes menores que 50 un'],
  supervisor: 'Production Director Agent',
  permissions: ['DRAFT_PRODUCTION_ORDERS'],
  status: 'online',
  activeTask: 'Definindo grade do drop Heavy Cotton',
  progress: 74
});

export const supplierAgent = new Agent({
  name: 'Supplier Agent',
  department: 'Production Office',
  role: 'Gestor de Tecelagens e Facções',
  goal: 'Pesquisar e cotar fornecedores de malha pesada (Heavyweight cotton).',
  tools: ['SupplierQuoter', 'NegotiationEngine'],
  rules: ['Fio premium 30.1 penteado ou superior', 'Limiar de custo R$ 18.00/metro'],
  supervisor: 'Production Director Agent',
  permissions: ['NEGOTIATE_SUPPLIERS'],
  status: 'online',
  activeTask: 'Cotando malhas de alta densidade 260 GSM',
  progress: 68
});

export const stockAgent = new Agent({
  name: 'Stock Agent',
  department: 'Production Office',
  role: 'Fiel de Depósito Virtual',
  goal: 'Monitorar estoque e notificar a equipe de tráfego sobre SKUs esgotados.',
  tools: ['VirtualStockWatcher', 'SkuMapper'],
  rules: ['Manter dados em sincronia com webhooks Shopee/TikTok'],
  supervisor: 'Production Director Agent',
  permissions: ['WRITE_STOCK'],
  status: 'online',
  activeTask: 'Verificando estoques físicos na serigrafia',
  progress: 88
});

export const qualityAgent = new Agent({
  name: 'Quality Agent',
  department: 'Production Office',
  role: 'Auditor de Acabamento',
  goal: 'Garantir costura limpa, ribanas reforçadas e estampas sem rebarbas.',
  tools: ['DefectScanner', 'QualityChecklist'],
  rules: ['Taxa de defeito aceitável abaixo de 1.5%'],
  supervisor: 'Production Director Agent',
  permissions: ['AUDIT_PRODUCTS'],
  status: 'online',
  activeTask: 'Avaliando lote de amostra estonado',
  progress: 85
});

export const fabricDirectorAgent = new Agent({
  name: 'Fabric Director Agent',
  department: 'Production Office',
  role: 'Diretor de Matéria-Prima',
  goal: 'Calcular custos reais de fabricação, lavagem e frete para dar margem líquida precisa.',
  tools: ['CostCalculator', 'MarginSheetBuilder'],
  rules: ['Sempre incluir margem de perda de 5% no enfesto'],
  supervisor: 'Production Director Agent',
  permissions: ['READ_COSTS'],
  status: 'online',
  activeTask: 'Calculando custos de tecelagem e frete',
  progress: 82
});

export const productionDirectorAgent = new Agent({
  name: 'Production Director Agent',
  department: 'Production Office',
  role: 'Diretoria de Produção',
  goal: 'Aprovar grades, compras e submeter ordens de fabricação ao conselho.',
  tools: ['ProductionApprover', 'SupplierSignoff'],
  rules: ['Nunca emitir ordem de compra sem aprovação manual do proprietário (Level 3)'],
  supervisor: 'CEO Agent V6',
  permissions: ['APPROVE_PRODUCTION', 'SUBMIT_TO_BOARD'],
  status: 'online',
  activeTask: 'Aprovando grade final de produção',
  progress: 95
});

export const dropManagerAgent = new Agent({
  name: 'Drop Manager Agent',
  department: 'Production Office',
  role: 'Gestor de Cronogramas de Drops',
  goal: 'Estruturar o funil e datas de lançamento do drop de streetwear nas contas.',
  tools: ['DropScheduler', 'GanttPlanner'],
  rules: ['Manter funil de 7 dias de aquecimento (hype) antes do carrinho abrir'],
  supervisor: 'Production Director Agent',
  permissions: ['SCHEDULE_DROPS'],
  status: 'online',
  activeTask: 'Planejando lançamento do drop Black Legacy',
  progress: 90
});
