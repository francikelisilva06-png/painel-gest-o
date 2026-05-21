import { AgentManager } from './AgentManager';
import { CommunicationHub } from './CommunicationHub';

class MeetingEngineClass {
  constructor() {
    this.pastMeetings = [];
  }

  // Hierarchical meeting flow:
  // Department Agents ➔ Department Director ➔ BusinessBrain ➔ CEOAgent
  conductMeeting(goalText, departmentKey) {
    console.log(`[MeetingEngine] Iniciando reunião para o departamento: ${departmentKey}`);
    
    // 1. Gather department agents and inputs
    const agents = this.getDepartmentAgents(departmentKey);
    const director = this.getDepartmentDirector(departmentKey);
    
    if (!director) {
      return {
        error: true,
        message: `Diretor não localizado para o departamento: ${departmentKey}`
      };
    }

    // Invite members to the meeting
    const inviteeIds = [...agents.map(a => a.id), director.id];
    CommunicationHub.sendMeetingInvitation(goalText, inviteeIds);

    // 2. Gather inputs and problems/opportunities from department agents
    const problems = [];
    const opportunities = [];
    const recommendations = [];

    agents.forEach(agent => {
      // Simulate input/output gathering
      agent.status = 'busy';
      agent.activeTask = `Formulando parecer para meta: ${goalText}`;
      
      if (agent.role.includes('Criação') || agent.role.includes('Creator')) {
        opportunities.push(`${agent.name}: Identificou novos conceitos com score estético favorável.`);
      } else if (agent.role.includes('Auditor') || agent.role.includes('Safety') || agent.role.includes('Guardian')) {
        problems.push(`${agent.name}: Detectou necessidade de calibração de CPA e ROAS.`);
      } else {
        recommendations.push(`${agent.name}: Sugere alinhamento operacional imediato.`);
      }
    });

    // 3. Department Director combines opinions and crafts departmental advice
    director.status = 'busy';
    director.activeTask = `Consolidando relatórios de ${departmentKey}`;
    const directorReport = `Parecer do Diretor (${director.name}): Viabilidade técnica confirmada. Oportunidades superam riscos identificados.`;
    recommendations.push(directorReport);

    // 4. Send report to Business Brain for inter-department synthesis
    const brain = AgentManager.agentsRegistry.get('brain');
    brain.status = 'busy';
    brain.activeTask = 'Sintetizando relatórios departamentais';
    const brainSynthesis = `Business Brain: Consolidou metas de tráfego, produção e segurança. Resolveu conflitos de margem.`;

    // 5. Submit synthesis to CEO Agent for final strategic resolution
    const ceo = AgentManager.agentsRegistry.get('ceo');
    ceo.status = 'busy';
    ceo.activeTask = 'Homologando ata de resolução final';
    
    const finalStrategy = `CEO Agent: Lançamento do drop homologado com CBO unificado. Trava de segurança SafetyAgent de 20% ativada no caixa.`;

    // Release agents back to online status
    inviteeIds.forEach(id => {
      const agent = AgentManager.agentsRegistry.get(id);
      if (agent) {
        agent.status = 'online';
        agent.activeTask = 'Aguardando tarefas...';
      }
    });
    brain.status = 'online';
    brain.activeTask = 'Aguardando tarefas...';
    ceo.status = 'online';
    ceo.activeTask = 'Aguardando tarefas...';

    const meetingOutput = {
      id: Date.now(),
      timestamp: new Date().toLocaleString(),
      goal: goalText,
      department: departmentKey,
      problems: problems.length > 0 ? problems : [`Nenhum problema grave no departamento de ${departmentKey}`],
      opportunities: opportunities.length > 0 ? opportunities : [`Tendências quentes absorvidas`],
      recommendations,
      brainSynthesis,
      finalStrategy
    };

    this.pastMeetings.push(meetingOutput);
    CommunicationHub.broadcast('meeting_completed', meetingOutput);

    return meetingOutput;
  }

  getDepartmentAgents(departmentKey) {
    const list = [];
    AgentManager.agentsRegistry.forEach((agent, id) => {
      if (agent.department.toLowerCase().includes(departmentKey.toLowerCase()) && !agent.role.includes('Diretor') && !agent.role.includes('Aprovação') && !agent.role.includes('Diretoria')) {
        list.push({ id, ...agent });
      }
    });
    return list;
  }

  getDepartmentDirector(departmentKey) {
    let director = null;
    AgentManager.agentsRegistry.forEach((agent, id) => {
      if (agent.department.toLowerCase().includes(departmentKey.toLowerCase()) && (agent.role.includes('Diretor') || agent.role.includes('Aprovação') || agent.role.includes('Diretoria'))) {
        director = { id, ...agent };
      }
    });
    return director;
  }
}

export const MeetingEngine = new MeetingEngineClass();
export default MeetingEngine;
