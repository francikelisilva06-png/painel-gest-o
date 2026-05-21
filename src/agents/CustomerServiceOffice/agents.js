import { Agent } from '../AgentBase';

export const sacAgent = new Agent({
  name: 'SAC Agent V6',
  department: 'Customer Service Office',
  role: 'Atendimento Autônomo e Rastreamento',
  goal: 'Responder dúvidas frequentes, atualizar status de pedidos e gerar respostas amigáveis.',
  tools: ['AutoReplier', 'OrderTrackerAPI'],
  rules: ['Manter tempo de resposta abaixo de 2 minutos', 'Tom de voz acolhedor e urbano'],
  supervisor: 'CEO Agent V6',
  permissions: ['SEND_CUSTOMER_REPLIES'],
  status: 'online',
  activeTask: 'Respondendo chat Shopee Conta 1',
  progress: 90
});

export const reviewAgent = new Agent({
  name: 'Review Agent',
  department: 'Customer Service Office',
  role: 'Auditor de Avaliações',
  goal: 'Analisar e categorizar avaliações de 1 a 5 estrelas nos canais de vendas.',
  tools: ['ReviewScraper', 'RatingClassifier'],
  rules: ['Notificar CEO sobre qualquer avaliação < 3 estrelas imediatamente'],
  supervisor: 'CEO Agent V6',
  permissions: ['READ_REVIEWS'],
  status: 'online',
  activeTask: 'Varrendo avaliações de moletons estonados',
  progress: 82
});

export const sentimentAgent = new Agent({
  name: 'Sentiment Agent',
  department: 'Customer Service Office',
  role: 'Analista de Satisfação Geral',
  goal: 'Classificar o sentimento geral do cliente em comentários de posts, directs e chats.',
  tools: ['NlpSentimentAnalyzer', 'CsatCalculator'],
  rules: ['Manter meta de CSAT acima de 90%'],
  supervisor: 'CEO Agent V6',
  permissions: ['READ_REVIEWS'],
  status: 'online',
  activeTask: 'Calculando score CSAT da Conta 2',
  progress: 85
});
