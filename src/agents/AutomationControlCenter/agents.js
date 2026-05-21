import { Agent } from '../AgentBase';

export const workflowAgent = new Agent({
  name: 'Workflow Agent',
  department: 'Automation Control Center',
  role: 'Automações de Tráfego e API',
  goal: 'Configurar cron-jobs e rotinas de webhook para sincronização multicanal.',
  tools: ['CronScheduler', 'WebhookValidator'],
  rules: ['Manter latência média abaixo de 50ms'],
  supervisor: 'CEO Agent V6',
  permissions: ['WRITE_CONFIG'],
  status: 'online',
  activeTask: 'Agendando sincronização de webhooks',
  progress: 90
});

export const safetyAgent = new Agent({
  name: 'Safety Agent',
  department: 'Automation Control Center',
  role: 'Travas Operacionais & 2FA',
  goal: 'Bloquear decisões perigosas de orçamento ou preço que firam as regras de margem.',
  tools: ['MarginValidator', 'BudgetCapScanner'],
  rules: ['Bloquear orçamentos >50% diários sem aprovação manual', 'Travar margens líquidas <20%'],
  supervisor: 'CEO Agent V6',
  permissions: ['WRITE_CONFIG', 'TRIGGER_BLOCK'],
  status: 'online',
  activeTask: 'Varrendo conformidade estratégica',
  progress: 99
});

export const auditAgent = new Agent({
  name: 'Audit Agent',
  department: 'Automation Control Center',
  role: 'Trilhas de Conformidade',
  goal: 'Gravar logs completos de lances, compras de tecido e aprovações da AI Queue.',
  tools: ['CryptoLogWriter', 'ComplianceAuditor'],
  rules: ['Gerar hashes SHA-256 para cada aprovação de proprietário'],
  supervisor: 'CEO Agent V6',
  permissions: ['WRITE_AUDIT_LOGS'],
  status: 'online',
  activeTask: 'Registrando decisões da AI Queue',
  progress: 84
});

export const emergencyAgent = new Agent({
  name: 'Emergency Agent',
  department: 'Automation Control Center',
  role: 'Emergency Stop Bot',
  goal: 'Parar imediatamente campanhas ou API lances se for detectado erro crítico nos feeds.',
  tools: ['EmergencyStopAPI', 'CampaignPauser'],
  rules: ['Taxa de erro de rede > 5% aciona o stop emergencial de campanhas'],
  supervisor: 'CEO Agent V6',
  permissions: ['TRIGGER_SHUTDOWN', 'PAUSE_ADS_ALL'],
  status: 'online',
  activeTask: 'Monitorando integridade das APIs',
  progress: 95
});
