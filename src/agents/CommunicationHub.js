import { AgentManager } from './AgentManager';

class CommunicationHubClass {
  constructor() {
    this.messageHistory = [];
    this.subscribers = new Set();
  }

  // Send a message between two agents
  sendMessage(fromId, toId, content) {
    const fromAgent = AgentManager.agentsRegistry.get(fromId);
    const toAgent = AgentManager.agentsRegistry.get(toId);

    if (!fromAgent || !toAgent) {
      console.warn(`[CommunicationHub] Agente de origem (${fromId}) ou destino (${toId}) não localizado.`);
      return false;
    }

    const message = {
      id: Date.now() + Math.random().toString(36).substr(2, 5),
      timestamp: new Date().toLocaleString(),
      from: fromAgent.name,
      fromId,
      to: toAgent.name,
      toId,
      content
    };

    this.messageHistory.push(message);
    
    // Log message in target agent's input/output feed
    toAgent.input = content;
    toAgent.output = `Mensagem recebida de ${fromAgent.name}: "${content}"`;
    toAgent.memory.push({
      event: 'message_received',
      from: fromAgent.name,
      message: content,
      timestamp: message.timestamp
    });

    // Notify any subscribers (UI/stores)
    this.broadcast('message_sent', message);
    return message;
  }

  // Route a task through the hierarchical pipeline
  routeTask(originDepartment, taskName, initialDetails) {
    console.log(`[CommunicationHub] Roteando tarefa: "${taskName}" do departamento ${originDepartment}`);
    
    this.broadcast('task_routed', {
      originDepartment,
      taskName,
      timestamp: new Date().toLocaleString()
    });

    return {
      status: 'routed',
      path: `${originDepartment} ➔ Communication Hub ➔ Supervisor ➔ Queue`,
      timestamp: new Date().toLocaleString()
    };
  }

  // Resolve analytical conflicts between agents
  resolveConflict(agentAId, agentBId, issueDescription) {
    console.log(`[CommunicationHub] Conflito detectado entre ${agentAId} e ${agentBId}: ${issueDescription}`);
    
    const brain = AgentManager.agentsRegistry.get('brain');
    const solution = brain.assignTask(`Dirimir conflito entre ${agentAId} e ${agentBId}: "${issueDescription}"`);

    const resolution = {
      id: Date.now(),
      agents: [agentAId, agentBId],
      issue: issueDescription,
      solution,
      timestamp: new Date().toLocaleString()
    };

    this.broadcast('conflict_resolved', resolution);
    return resolution;
  }

  // Broadcast events to the system
  broadcast(eventType, eventData) {
    const payload = { eventType, eventData, timestamp: new Date().toLocaleString() };
    this.subscribers.forEach(callback => {
      try {
        callback(payload);
      } catch (err) {
        console.error('[CommunicationHub Subscriber Error]', err);
      }
    });
  }

  // Subscribe to real-time events
  subscribe(callback) {
    this.subscribers.add(callback);
    return () => this.subscribers.delete(callback);
  }

  // Dispatch meeting invitations to directors
  sendMeetingInvitation(meetingGoal, inviteeIds = []) {
    console.log(`[CommunicationHub] Enviando convites de reunião para: ${inviteeIds.join(', ')}`);
    
    inviteeIds.forEach(id => {
      const agent = AgentManager.agentsRegistry.get(id);
      if (agent) {
        agent.activeTask = 'Em reunião extraordinária';
        agent.status = 'busy';
        agent.memory.push({
          event: 'meeting_invite_accepted',
          goal: meetingGoal,
          timestamp: new Date().toLocaleString()
        });
      }
    });

    this.broadcast('meeting_invitations_sent', {
      goal: meetingGoal,
      invitees: inviteeIds,
      timestamp: new Date().toLocaleString()
    });

    return true;
  }
}

export const CommunicationHub = new CommunicationHubClass();
export default CommunicationHub;
