// V6 Automation Control Center - Workflow, Safety, Audit & Emergency Stop
export const WorkflowAgent = {
  name: 'Workflow Agent',
  role: 'Automações de Tráfego e API',
  avatar: '🤖',
  status: 'online',
  activeTask: 'Agendando sincronização de webhooks',
  reasoning: 'Configurando rotinas cron para sincronização automática de pedidos e atualização do estoque virtual a cada 5 min.'
};

export const SafetyAgent = {
  name: 'Safety Agent',
  role: 'Travas Operacionais & 2FA',
  avatar: '🔒',
  status: 'online',
  activeTask: 'Varrendo conformidade estratégica',
  reasoning: 'Bloqueando qualquer aumento de verba >50% ou margens <20% de lucro líquido sem aprovação manual.',
  
  validateDecision(type, data) {
    // Rules: block negative margins, block budget spikes
    if (type === 'budget' && data.newBudget > data.currentBudget * 1.5) {
      return { allowed: false, reason: 'Pico de orçamento detectado! Aumento excede 50% diários (Bloqueado por Segurança).' };
    }
    if (type === 'margin' && data.marginPercent < 20.0) {
      return { allowed: false, reason: 'Margem insuficiente! O lucro do drop está abaixo do limite corporativo de 20%.' };
    }
    return { allowed: true };
  }
};

export const AuditAgent = {
  name: 'Audit Agent',
  role: 'Trilhas de Conformidade',
  avatar: '📜',
  status: 'online',
  activeTask: 'Registrando decisões da AI Queue',
  reasoning: 'Gravando hash criptográfico de aprovações com 2FA do proprietário para logs de conformidade de auditoria.'
};

export const EmergencyAgent = {
  name: 'Emergency Agent',
  role: 'Emergency Stop Bot',
  avatar: '🚨',
  status: 'online',
  activeTask: 'Monitorando integridade das APIs',
  reasoning: 'Pronto para cessar todos os lances de anúncios e pausar campanhas no caso de oscilações ou alta taxa de erros da API.',
  
  triggerEmergencyShutdown() {
    console.log('[Emergency Agent] SHUTDOWN: Todas as campanhas de tráfego pago pausadas por segurança.');
    return true;
  }
};
