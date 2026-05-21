import { create } from 'zustand';

export const useAiStore = create((set) => ({
  automationLevel: 3, // 1 = Fully Automatic, 2 = Auto + Notify, 3 = Approval Required (V6)
  
  approvals: [
    {
      id: 1,
      agent: 'Ads Agent',
      channel: 'Shopee Conta 2',
      type: 'budget',
      product: 'Bermuda Cargo Heavy Cotton',
      title: 'Aumentar Orçamento (Bermuda Cargo)',
      description: 'Subir verba diária da Bermuda Cargo de R$ 60,00 para R$ 69,00 na Shopee Conta 2.',
      reasoning: 'O ROAS atual de 4.8x está significativamente acima da meta de 3.5x. A taxa de lances está sob baixa concorrência neste horário.',
      risk: 'Efeito leve de fadiga de criativo em 10 dias se novos anúncios não forem programados.',
      impact: '+6 pedidos/dia, +R$ 144,00 lucro estimado/semana.',
      status: 'pending',
      metadata: { budget: 60.00 }
    },
    {
      id: 2,
      agent: 'ProfitGuardian V2',
      channel: 'Shopee Conta 3',
      type: 'pause',
      product: 'Moletom Oversized Acid Wash',
      title: 'Pausar Campanha (Moletom Oversized)',
      description: 'Pausar a campanha do Moletom Oversized Acid Wash devido ao CPA abusivo.',
      reasoning: 'ROAS de 1.8x está drenando margem de lucro líquido (target 3.5x). CTR muito baixo de 1.1% indica falha severa de criativo.',
      risk: 'Redução temporária de impressões orgânicas na categoria de moletons da Conta 3.',
      impact: 'Cessa o desperdício diário de R$ 45,00. Retorno imediato de R$ 84,00 ao saldo líquido semanal.',
      status: 'pending',
      metadata: { budget: 45.00 }
    },
    {
      id: 3,
      agent: 'Ads Agent',
      channel: 'TikTok Shop',
      type: 'budget',
      product: 'Camiseta Urban Black',
      title: 'Aumentar Orçamento (Camiseta Urban Black)',
      description: 'Sugerido ajuste de orçamento na campanha Camiseta Urban Black.',
      reasoning: 'ROAS alto e CTR acima da média operacional.',
      suggestion: 'Aumentar orçamento +10%',
      impact: '+4 pedidos por dia',
      risk: 'Baixo',
      status: 'pending',
      metadata: { budget: 80.00 }
    }
  ],
  resolvedApprovals: [],
  operationsTasks: [
    { id: 1, title: 'Revisar palavras-chave negativas na Shopee Conta 3', priority: 'Crítica', category: 'Ads', completed: false },
    { id: 2, title: 'Enviar novas artes estonadas para estamparia', priority: 'Alta', category: 'Produção', completed: false },
    { id: 3, title: 'Solicitar cotação de tecido premium de 260 GSM', priority: 'Média', category: 'Estoque', completed: false },
    { id: 4, title: 'Programar postagens de provador no TikTok Shop', priority: 'Alta', category: 'Creative', completed: false }
  ],
  memoryLogs: [
    { id: 1, timestamp: '12/05/2026 10:14', type: 'strategy_learned', title: 'Ajuste de Lances Eficientes', description: 'Campanhas de moletons iniciadas após as 18h têm ROAS 22% maior na TikTok Shop devido ao comportamento de navegação noturna.' },
    { id: 2, timestamp: '14/05/2026 15:32', type: 'error_prevented', title: 'Bloqueio de Orçamento Ineficiente', description: 'Campanha de Bermuda Cargo na Conta 1 pausada automaticamente após CPA subir para R$ 19.80, evitando desperdício de R$ 450.' }
  ],

  // V6 Board Meetings Database
  boardMeetings: [
    {
      id: 1,
      timestamp: '21/05/2026 01:22',
      goal: 'Alcançar meta de 100 pedidos/dia com lançamento da Coleção Black Legacy',
      debate: [
        { sender: 'CEO Agent', message: 'Diretiva do drop: Bater 100 pedidos por dia mantendo margem acima de 25%.' },
        { sender: 'Design Office', message: 'Coleção Black Legacy (Camiseta Boxy Heavyweight + Estampa Gótica) está finalizada e com score de 78% de conversão.' },
        { sender: 'Marketing Office', message: 'Projeção de ROAS inicial de 4.2x no tráfego direcionado ao público-alvo de streetwear.' },
        { sender: 'Finance Office', message: 'Custo unitário consolidado em R$ 15.00. Margem livre projetada em 32.5%. Fluxo de caixa pronto.' },
        { sender: 'Growth Office', message: 'Hashtag #oversizedvibes com alta explosiva de 89% no TikTok, impulsionando a demanda.' }
      ],
      decision: 'Aprovado! Iniciar drop na sexta-feira às 19h com escala inicial unificada na Shopee e TikTok Shop.'
    }
  ],

  // V6 Visual AI Headquarters Avatars
  aiOfficeAgents: [
    { id: 'ceo', department: 'Executive Floor', name: 'CEO Agent', role: 'Define metas e diretrizes', avatar: '💼', status: 'Revisando relatórios', progress: 85, reasoning: 'Alcançar 100 pedidos diários garantindo segurança do caixa.' },
    { id: 'design', department: 'Design Office', name: 'Design Creator', role: 'Cria estampas e artes', avatar: '🎨', status: 'Desenhando estampa', progress: 92, reasoning: 'Utilizando estética gótica minimalista no drop Black Legacy.' },
    { id: 'prod', department: 'Production Office', name: 'Supplier Agent', role: 'Gerencia fornecedores', avatar: '🏭', status: 'Cotando tecidos', progress: 60, reasoning: 'Negociando fio premium penteado 30.1 com tecelagens locais.' },
    { id: 'mkt', department: 'Marketing Office', name: 'Campaign Creator', role: 'Cria campanhas e lances', avatar: '🎯', status: 'Estruturando CBO', progress: 75, reasoning: 'Agrupando interesses em streetwear e moda urbana.' },
    { id: 'content', department: 'Content Office', name: 'Video Agent', role: 'Gera vídeos virais', avatar: '🎬', status: 'Roteirizando Shorts', progress: 45, reasoning: 'Transições rápidas e gancho visual forte de 3 segundos.' },
    { id: 'finance', department: 'Finance Office', name: 'Profit Guardian', role: 'Previne prejuízos e fugas', avatar: '🛡️', status: 'Monitorando ROAS', progress: 99, reasoning: 'Travas operacionais ativas contra picos de CPA.' }
  ],

  setAutomationLevel: (level) => set({ automationLevel: level }),

  toggleTask: (id) => set((state) => ({
    operationsTasks: state.operationsTasks.map((t) => 
      t.id === id ? { ...t, completed: !t.completed } : t
    )
  })),

  pushMemoryLog: (log) => set((state) => ({
    memoryLogs: [log, ...state.memoryLogs]
  })),

  addApproval: (approval) => set((state) => ({
    approvals: [approval, ...state.approvals]
  })),

  resolveApproval: (id, status, details = {}) => set((state) => {
    const item = state.approvals.find(a => a.id === id);
    if (!item) return {};
    const resolvedItem = { 
      ...item, 
      status, 
      ...details 
    };
    return {
      approvals: state.approvals.filter(a => a.id !== id),
      resolvedApprovals: [resolvedItem, ...state.resolvedApprovals]
    };
  }),

  // Add V6 interactions
  runBoardMeeting: (goalText) => set((state) => {
    const newMeeting = {
      id: Date.now(),
      timestamp: new Date().toLocaleString(),
      goal: goalText,
      debate: [
        { sender: 'CEO Agent', message: `Iniciando debate extraordinário: ${goalText}.` },
        { sender: 'Design Office', message: 'Estampas e grade de camisetas da nova coleção streetwear revisadas e aprovadas pelo diretor.' },
        { sender: 'Marketing Office', message: 'Estruturação de lances CBO configurada com CPA inicial em R$ 11.20.' },
        { sender: 'Finance Office', message: 'Margens operacionais blindadas pelo Profit Guardian com Break-Even calculado.' },
        { sender: 'Growth Office', message: 'Engajamento de hashtags virais no TikTok superando estimativas.' }
      ],
      decision: 'Aprovado por unanimidade! Fila de Ações notificada e pronta para supervisão humana.'
    };
    return {
      boardMeetings: [newMeeting, ...state.boardMeetings]
    };
  }),

  updateAgentProgress: (id, progress, details = {}) => set((state) => ({
    aiOfficeAgents: state.aiOfficeAgents.map((a) => 
      a.id === id ? { ...a, progress, ...details } : a
    )
  }))
}));
