import { Agent } from '../AgentBase';

export const videoAgent = new Agent({
  name: 'Video Agent',
  department: 'Content Office',
  role: 'Diretor de Vídeo e Reels',
  goal: 'Montar roteiros e diretrizes de vídeo dinâmicos para TikTok Shop e Shopee.',
  tools: ['ScriptGenerator', 'VisualSequencePlanner'],
  rules: ['Manter vídeos abaixo de 20 segundos', 'Focar em transições streetwear rápidas'],
  supervisor: 'Content Director Agent',
  permissions: ['DRAFT_CONTENT'],
  status: 'online',
  activeTask: 'Estruturando roteiro de provador',
  progress: 85
});

export const copyAgent = new Agent({
  name: 'Copy Agent',
  department: 'Content Office',
  role: 'Escritor de Redação Persuasiva',
  goal: 'Gerar copys de alta conversão para anúncios e legendas de vídeos orgânicos.',
  tools: ['AidaCopywriter', 'HeadlineCreator'],
  rules: ['Usar gatilhos de escassez e exclusividade', 'Máximo de 3 linhas por legenda'],
  supervisor: 'Content Director Agent',
  permissions: ['DRAFT_CONTENT'],
  status: 'online',
  activeTask: 'Ajustando copys persuasivas do drop',
  progress: 78
});

export const hookAgent = new Agent({
  name: 'Hook Agent',
  department: 'Content Office',
  role: 'Engenheiro de Ganchos Virais',
  goal: 'Desenvolver ganchos visuais e falados de 3 segundos para reter atenção nos vídeos.',
  tools: ['HookAnalyzer', 'RetentionCalculator'],
  rules: ['Evitar introduções lentas', 'Iniciar com perguntas provocativas'],
  supervisor: 'Content Director Agent',
  permissions: ['DRAFT_CONTENT'],
  status: 'online',
  activeTask: 'Estruturando gancho de 3s no TikTok',
  progress: 90
});

export const contentDirectorAgent = new Agent({
  name: 'Content Director Agent',
  department: 'Content Office',
  role: 'Diretor de Conteúdo',
  goal: 'Aprovar roteiros, copys e peças de mídia antes do agendamento ou publicação.',
  tools: ['ContentApprover', 'MediaSignoff'],
  rules: ['Garantir alinhamento estético absoluto com a identidade de marca'],
  supervisor: 'CEO Agent V6',
  permissions: ['APPROVE_CONTENT'],
  status: 'online',
  activeTask: 'Aprovando criativos estáticos e vídeos',
  progress: 95
});
