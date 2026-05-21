import { Agent } from './AgentBase';

// Import all specific agents
import { ceoAgent } from './CEOAgent/ceo';
import { businessBrain } from './BusinessBrain/brain';
import { supervisorAgent } from './SupervisorAgent/supervisor';
import { 
  designCreatorAgent, collectionAgent, designReviewerAgent, designConversionAgent, designDirectorAgent 
} from './DesignOffice/agents';
import { 
  campaignCreatorAgent, campaignReviewerAgent, marketingDirectorAgent 
} from './MarketingOffice/agents';
import { 
  videoAgent, copyAgent, hookAgent, contentDirectorAgent 
} from './ContentOffice/agents';
import { 
  demandForecastAgent, productionPlannerAgent, supplierAgent, stockAgent, qualityAgent, fabricDirectorAgent, productionDirectorAgent, dropManagerAgent 
} from './ProductionOffice/agents';
import { 
  financeAgent, profitGuardianAgent, cashFlowAgent, breakEvenAgent 
} from './FinanceOffice/agents';
import { 
  sacAgent, reviewAgent, sentimentAgent 
} from './CustomerServiceOffice/agents';
import { 
  trendAgent, competitorAgent, growthAgent 
} from './GrowthOffice/agents';
import { 
  workflowAgent, safetyAgent, auditAgent, emergencyAgent 
} from './AutomationControlCenter/agents';

class AgentManagerClass {
  constructor() {
    this.agentsRegistry = new Map();
    this.initializeRegistry();
  }

  initializeRegistry() {
    // Executive Floor
    this.registerAgent('ceo', ceoAgent);
    this.registerAgent('brain', businessBrain);
    this.registerAgent('supervisor', supervisorAgent);

    // Design Office
    this.registerAgent('design_creator', designCreatorAgent);
    this.registerAgent('collection_agent', collectionAgent);
    this.registerAgent('design_reviewer', designReviewerAgent);
    this.registerAgent('design_conversion', designConversionAgent);
    this.registerAgent('design_director', designDirectorAgent);

    // Marketing Office
    this.registerAgent('campaign_creator', campaignCreatorAgent);
    this.registerAgent('campaign_reviewer', campaignReviewerAgent);
    this.registerAgent('marketing_director', marketingDirectorAgent);

    // Content Office
    this.registerAgent('video_agent', videoAgent);
    this.registerAgent('copy_agent', copyAgent);
    this.registerAgent('hook_agent', hookAgent);
    this.registerAgent('content_director', contentDirectorAgent);

    // Production Office
    this.registerAgent('demand_forecast', demandForecastAgent);
    this.registerAgent('production_planner', productionPlannerAgent);
    this.registerAgent('supplier_agent', supplierAgent);
    this.registerAgent('stock_agent', stockAgent);
    this.registerAgent('quality_agent', qualityAgent);
    this.registerAgent('fabric_director', fabricDirectorAgent);
    this.registerAgent('production_director', productionDirectorAgent);
    this.registerAgent('drop_manager', dropManagerAgent);

    // Finance Office
    this.registerAgent('finance_analyst', financeAgent);
    this.registerAgent('profit_guardian', profitGuardianAgent);
    this.registerAgent('cash_flow', cashFlowAgent);
    this.registerAgent('break_even', breakEvenAgent);

    // Customer Service Office
    this.registerAgent('sac_agent', sacAgent);
    this.registerAgent('review_agent', reviewAgent);
    this.registerAgent('sentiment_agent', sentimentAgent);

    // Growth Office
    this.registerAgent('trend_agent', trendAgent);
    this.registerAgent('competitor_agent', competitorAgent);
    this.registerAgent('growth_agent', growthAgent);

    // Automation Control Center
    this.registerAgent('workflow_agent', workflowAgent);
    this.registerAgent('safety_agent', safetyAgent);
    this.registerAgent('audit_agent', auditAgent);
    this.registerAgent('emergency_agent', emergencyAgent);
  }

  registerAgent(id, agentInstance) {
    this.agentsRegistry.set(id, agentInstance);
  }

  createAgent(id, details) {
    const newAgent = new Agent(details);
    this.registerAgent(id, newAgent);
    return newAgent;
  }

  activateAgent(id) {
    const agent = this.agentsRegistry.get(id);
    if (agent) {
      agent.status = 'online';
      agent.activeTask = 'Aguardando tarefas...';
    }
  }

  deactivateAgent(id) {
    const agent = this.agentsRegistry.get(id);
    if (agent) {
      agent.status = 'offline';
      agent.activeTask = 'Inativo';
      agent.progress = 0;
    }
  }

  assignTask(id, taskInput) {
    const agent = this.agentsRegistry.get(id);
    if (agent && agent.status !== 'offline') {
      return agent.assignTask(taskInput);
    }
    return `Agent ${id} is offline or unavailable.`;
  }

  resolveConflicts(conflictDetails) {
    console.log(`[AgentManager] Resolvendo conflito: ${conflictDetails.description}`);
    // Combine decisions in the Business Brain
    const solution = businessBrain.assignTask(`Resolver conflito: ${conflictDetails.description}`);
    return {
      resolved: true,
      decision: solution,
      timestamp: new Date().toLocaleString()
    };
  }

  monitorPerformance() {
    const stats = [];
    this.agentsRegistry.forEach((agent, id) => {
      stats.push({
        id,
        name: agent.name,
        department: agent.department,
        status: agent.status,
        progress: agent.progress,
        task: agent.activeTask
      });
    });
    return stats;
  }

  distributePriorities(department, prioritiesList) {
    console.log(`[AgentManager] Distribuindo prioridades para o departamento ${department}`);
    // Distribute via supervisor agent
    return supervisorAgent.assignTask(`Distribuir prioridades em ${department}: ${prioritiesList.join(', ')}`);
  }

  triggerMeetings(goal) {
    console.log(`[AgentManager] Convocando conselho extraordinário para debater: ${goal}`);
    return `Reunião iniciada com sucesso.`;
  }
}

export const AgentManager = new AgentManagerClass();
export default AgentManager;
