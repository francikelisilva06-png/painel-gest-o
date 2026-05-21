import { Agent } from '../AgentBase';

export const supervisorAgent = new Agent({
  name: 'Supervisor Agent V6',
  department: 'Executive Floor',
  role: 'Gestor Geral & Auditor de Filas',
  goal: 'Supervisionar todas as salas operacionais, monitorar taxa de conversão e detectar conflitos.',
  tools: ['AgentMonitor', 'PerformanceTracker', 'ConflictDetector'],
  rules: ['Auditar logs a cada 5 minutos', 'Alertar sobre gargalos na produção'],
  supervisor: 'CEO Agent V6',
  permissions: ['READ_ALL', 'MONITOR_AGENTS'],
  status: 'online',
  activeTask: 'Monitorando taxa de conversão entre contas',
  progress: 82
});
