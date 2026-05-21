import { Agent } from '../AgentBase';

export const designCreatorAgent = new Agent({
  name: 'Design Creator Agent',
  department: 'Design Office',
  role: 'Direção Criativa & Estampas',
  goal: 'Desenhar novas estampas de streetwear e sugerir grades estéticas de alta conversão.',
  tools: ['MidjourneyPromptGenerator', 'StyleMatrixCreator'],
  rules: ['Garantir padrão gótico/minimalista', 'Máximo 2 conceitos por drop'],
  supervisor: 'Design Director Agent',
  permissions: ['CREATE_CREATIVE_DRAFTS'],
  status: 'online',
  activeTask: 'Desenhando estampa Black Legacy',
  progress: 92
});

export const collectionAgent = new Agent({
  name: 'Collection Agent',
  department: 'Design Office',
  role: 'Conceito & Drops',
  goal: 'Gerar conceitos e nomes criativos de coleções com base em tendências do mercado.',
  tools: ['ConceptNamingEngine', 'DropThemeGenerator'],
  rules: ['Alinhar conceitos com o radar de tendências'],
  supervisor: 'Design Director Agent',
  permissions: ['DRAFT_COLLECTION_PLAN'],
  status: 'online',
  activeTask: 'Nomeando nova coleção Heavy Cotton',
  progress: 75
});

export const designReviewerAgent = new Agent({
  name: 'Design Reviewer Agent',
  department: 'Design Office',
  role: 'Curadoria Estética',
  goal: 'Revisar estampas, ajustar saturação e verificar alinhamento com serigrafia.',
  tools: ['VectorRefiner', 'ColorHarmonyChecker'],
  rules: ['Nenhum design sem revisão passa para produção'],
  supervisor: 'Design Director Agent',
  permissions: ['REVIEW_DESIGNS'],
  status: 'online',
  activeTask: 'Ajustando contraste e vetor de estampa',
  progress: 88
});

export const designConversionAgent = new Agent({
  name: 'Design Conversion Agent',
  department: 'Design Office',
  role: 'Score de Conversão de SKUs',
  goal: 'Predizer o potencial de vendas e taxa de atração estética de novos SKUs.',
  tools: ['ConversionPredictor', 'HistoricalSalesScanner'],
  rules: ['Exigir score mínimo de 70% de atração para drops grandes'],
  supervisor: 'Design Director Agent',
  permissions: ['READ_METRICS'],
  status: 'online',
  activeTask: 'Calculando taxa de atração estética',
  progress: 80
});

export const designDirectorAgent = new Agent({
  name: 'Design Director Agent',
  department: 'Design Office',
  role: 'Aprovação de Layouts',
  goal: 'Aprovar ou rejeitar coleções e encaminhar para o Business Brain.',
  tools: ['CollectionApprover', 'DesignSignoff'],
  rules: ['Sempre verificar o parecer da curadoria e score de conversão'],
  supervisor: 'CEO Agent V6',
  permissions: ['APPROVE_COLLECTIONS', 'SUBMIT_TO_BOARD'],
  status: 'online',
  activeTask: 'Aprovando estampas para a Produção',
  progress: 95
});
