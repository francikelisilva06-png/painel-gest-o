import React from 'react';
import { 
  ShieldCheck, AlertTriangle, Play, Pause, Trash2, 
  TrendingUp, HelpCircle, Check, X, ShieldAlert, Award
} from 'lucide-react';

export default function MissionControl({ 
  approvals, 
  onApprove, 
  onReject, 
  resolvedApprovals,
  operationsTasks,
  onToggleTask
}) {
  const pendingCount = approvals.filter(a => a.status === 'pending').length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Title */}
      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '4px' }}>
          Mission Control <span className="text-neon-purple">• Desk de Decisão</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Revise e autorize as recomendações operacionais geradas pelos agentes de IA. Nenhuma ação crítica é executada sem seu aval.
        </p>
      </div>

      {/* Grid of decision status */}
      <div className="dashboard-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="glass-panel kpi-card" style={{ borderLeft: '3px solid var(--neon-purple)' }}>
          <div className="kpi-title"><ShieldAlert size={14} className="text-neon-purple" /> Pendentes Hoje</div>
          <div className="kpi-value">{pendingCount}</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Ações aguardando assinatura</div>
        </div>

        <div className="glass-panel kpi-card" style={{ borderLeft: '3px solid var(--profit-green)' }}>
          <div className="kpi-title"><ShieldCheck size={14} className="text-profit" /> Executadas com Sucesso</div>
          <div className="kpi-value">{resolvedApprovals.length}</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Auditorias e logs gravados na memória</div>
        </div>

        <div className="glass-panel kpi-card" style={{ borderLeft: '3px solid var(--neon-cyan)' }}>
          <div className="kpi-title"><Award size={14} className="text-neon-cyan" /> Nível de Alinhamento IA</div>
          <div className="kpi-value">94%</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Taxa de aceitação de recomendações</div>
        </div>
      </div>

      {/* Main Grid: Approvals (Left) & Operations Tasks (Right) */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1.2fr', gap: '24px' }}>
        
        {/* Left Column: Approval Center */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <ShieldAlert size={18} className="text-neon-purple" /> Central de Aprovações Requeridas
            </h3>

            {pendingCount === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-secondary)' }}>
                <ShieldCheck size={48} className="text-profit" style={{ margin: '0 auto 16px', display: 'block' }} />
                <h4 style={{ color: 'var(--text-primary)', marginBottom: '8px' }}>Tudo sob Controle</h4>
                <p style={{ fontSize: '0.85rem' }}>Os agentes de IA estão monitorando ativamente. Nenhuma ação pendente no momento.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {approvals.filter(a => a.status === 'pending').map((item) => (
                  <div 
                    key={item.id} 
                    className="glass-panel" 
                    style={{ 
                      padding: '20px', 
                      background: 'rgba(255,255,255,0.01)', 
                      border: '1px solid rgba(157, 78, 237, 0.15)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '16px'
                    }}
                  >
                    {/* Header Card */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="command-badge" style={{ borderColor: 'var(--neon-purple)', color: 'var(--neon-purple)', fontWeight: 'bold' }}>
                        APROVAÇÃO REQUERIDA • {item.agent}
                      </span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.channel}</span>
                    </div>

                    {/* Action Description */}
                    <div>
                      <h4 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {item.type === 'budget' && <TrendingUp size={16} className="text-neon-cyan" />}
                        {item.type === 'price' && <Award size={16} className="text-neon-pink" />}
                        {item.type === 'publish' && <Play size={16} className="text-profit" />}
                        {item.type === 'pause' && <Pause size={16} className="text-risk" />}
                        {item.type === 'delete' && <Trash2 size={16} className="text-risk" />}
                        {item.title}
                      </h4>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '6px' }}>
                        {item.description}
                      </p>
                    </div>

                    {/* AI Reasoning, Risk, and Expected Impact */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '12px', background: 'rgba(7, 6, 15, 0.5)', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
                      <div>
                        <span style={{ fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', color: 'var(--neon-cyan)', display: 'block', marginBottom: '2px' }}>
                          Raciocínio da IA:
                        </span>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{item.reasoning}</p>
                      </div>
                      
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '4px', borderTop: '1px solid rgba(255,255,255,0.03)', paddingTop: '12px' }}>
                        <div>
                          <span style={{ fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', color: 'var(--risk-red)', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '2px' }}>
                            <AlertTriangle size={12} /> Risco Associado:
                          </span>
                          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{item.risk}</p>
                        </div>
                        <div>
                          <span style={{ fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', color: 'var(--profit-green)', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '2px' }}>
                            <TrendingUp size={12} /> Impacto Esperado:
                          </span>
                          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{item.impact}</p>
                        </div>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '4px' }}>
                      <button 
                        onClick={() => onReject(item.id)} 
                        className="btn-secondary" 
                        style={{ padding: '8px 16px', fontSize: '0.85rem', color: 'var(--risk-red)', borderColor: 'rgba(239, 68, 68, 0.2)' }}
                      >
                        <X size={14} /> Rejeitar
                      </button>
                      <button 
                        onClick={() => onApprove(item.id)} 
                        className="btn-premium" 
                        style={{ padding: '8px 20px', fontSize: '0.85rem' }}
                      >
                        <Check size={14} /> Aprovar Execução
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          {/* Resolved History */}
          {resolvedApprovals.length > 0 && (
            <div className="glass-panel" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '16px', color: 'var(--text-secondary)' }}>
                Histórico de Ações Executadas ({resolvedApprovals.length})
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {resolvedApprovals.slice(-3).reverse().map((item, idx) => (
                  <div 
                    key={idx} 
                    style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'center', 
                      padding: '12px 16px', 
                      background: 'rgba(255,255,255,0.01)', 
                      border: '1px solid rgba(255,255,255,0.02)',
                      borderRadius: '8px'
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{item.title}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        Status: <span className={item.status === 'approved' ? "text-profit" : "text-risk"}>
                          {item.status === 'approved' ? 'Aprovado e Executado' : 'Rejeitado pelo Proprietário'}
                        </span> • Canal: {item.channel}
                      </div>
                    </div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Há poucos instantes</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Operations Agent Tasks */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="glass-panel" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Check size={18} className="text-neon-cyan" /> Operations Agent
              </h3>
              <span className="command-badge" style={{ borderColor: 'var(--neon-cyan)', color: 'var(--neon-cyan)' }}>IA Ativa</span>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '20px' }}>
              Tarefas operacionais priorizadas dinamicamente para aumentar o faturamento rumo à <strong>Fase 1 (30-40 pedidos/dia)</strong>.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {operationsTasks.map((task) => (
                <div 
                  key={task.id} 
                  style={{ 
                    display: 'flex', 
                    gap: '12px', 
                    padding: '14px', 
                    background: task.completed ? 'rgba(255,255,255,0.01)' : 'rgba(255,255,255,0.02)', 
                    border: '1px solid',
                    borderColor: task.completed ? 'transparent' : 'var(--border-light)',
                    borderRadius: '10px',
                    transition: 'var(--transition-smooth)'
                  }}
                >
                  <input 
                    type="checkbox" 
                    checked={task.completed} 
                    onChange={() => onToggleTask(task.id)}
                    style={{ 
                      marginTop: '3px',
                      width: '16px', 
                      height: '16px', 
                      accentColor: 'var(--neon-cyan)',
                      cursor: 'pointer' 
                    }}
                  />
                  <div style={{ flexGrow: 1 }}>
                    <div style={{ 
                      fontSize: '0.85rem', 
                      fontWeight: 600, 
                      color: task.completed ? 'var(--text-muted)' : 'var(--text-primary)',
                      textDecoration: task.completed ? 'line-through' : 'none'
                    }}>
                      {task.title}
                    </div>
                    <p style={{ 
                      fontSize: '0.75rem', 
                      color: 'var(--text-muted)', 
                      marginTop: '4px',
                      textDecoration: task.completed ? 'line-through' : 'none'
                    }}>
                      Prioridade: <span style={{ color: task.priority === 'Crítica' ? 'var(--risk-red)' : task.priority === 'Alta' ? 'var(--neon-purple)' : 'var(--text-secondary)' }}>{task.priority}</span> • {task.category}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
            <div style={{ marginTop: '20px', padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', border: '1px dashed var(--border-light)', fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', gap: '8px' }}>
              <HelpCircle size={14} style={{ flexShrink: 0 }} />
              <span>O Operations Agent reprioriza essa lista a cada ciclo de faturamento para focar em desperdícios e gargalos.</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
