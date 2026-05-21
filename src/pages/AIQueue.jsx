import React, { useState } from 'react';
import { 
  Play, ShieldAlert, Sparkles, TrendingUp, AlertTriangle, 
  CheckCircle, XCircle, Edit, ShieldCheck, HelpCircle, 
  Terminal, RefreshCw, BarChart3, Edit3
} from 'lucide-react';
import { useStore } from '../store';

export default function AIQueue() {
  const { 
    approvals, 
    resolvedApprovals, 
    approveApproval, 
    rejectApproval, 
    editAndApproveApproval 
  } = useStore();

  // Component local states
  const [editingId, setEditingId] = useState(null);
  const [editedBudget, setEditedBudget] = useState(80.00);

  // Start editing a recommendation
  const handleStartEdit = (item) => {
    setEditingId(item.id);
    // Prefill edited budget from item metadata budget, defaulting to 80.00
    setEditedBudget(item.metadata?.budget || 80.00);
  };

  // Save the custom edited budget and execute
  const handleSaveEdit = (id) => {
    editAndApproveApproval(id, parseFloat(editedBudget));
    setEditingId(null);
  };

  // Count metrics for summary widgets
  const totalPending = approvals.length;
  const totalApproved = resolvedApprovals.filter(a => a.status === 'approved').length;
  const totalRejected = resolvedApprovals.filter(a => a.status === 'rejected').length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '4px' }}>
            AI Action Queue <span className="text-neon-purple">• Fila de Execução</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Central inteligente supervisionada. Aprove, edite ou recuse recomendações geradas pelos agentes de IA.
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 12px', background: 'rgba(157, 78, 237, 0.05)', border: '1px solid rgba(157, 78, 237, 0.15)', borderRadius: '10px', fontSize: '0.8rem', color: 'var(--neon-purple)' }}>
          <ShieldCheck size={14} /> Governança Proprietário Ativa
        </div>
      </div>

      {/* Summary KPI Widgets */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
        
        <div className="glass-panel" style={{ padding: '20px' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase', fontWeight: 'bold' }}>Ações Pendentes</span>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', margin: '4px 0', color: 'var(--text-primary)' }}>{totalPending}</div>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Aguardando governança manual</span>
        </div>

        <div className="glass-panel" style={{ padding: '20px', borderLeft: '3px solid var(--profit-green)' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase', fontWeight: 'bold' }}>Aprovadas Hoje</span>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', margin: '4px 0', color: 'var(--profit-green)' }}>{totalApproved}</div>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Executadas com sucesso</span>
        </div>

        <div className="glass-panel" style={{ padding: '20px', borderLeft: '3px solid var(--risk-red)' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase', fontWeight: 'bold' }}>Recusadas Hoje</span>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', margin: '4px 0', color: 'var(--risk-red)' }}>{totalRejected}</div>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Registradas na memória preventiva</span>
        </div>

        <div className="glass-panel" style={{ padding: '20px', borderLeft: '3px solid var(--neon-cyan)' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase', fontWeight: 'bold' }}>Lucro Adicional Estimado</span>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', margin: '4px 0', color: 'var(--neon-cyan)' }}>R$ {(totalApproved * 32.00).toFixed(2)}</div>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Performance adicionada hoje</span>
        </div>

      </div>

      {/* Main Content: Pending list & Resolved Logs */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1.2fr', gap: '24px' }}>
        
        {/* Left Column: Active recommendations in queue */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Terminal size={18} className="text-neon-purple" /> Recomendações Críticas Pendentes
          </h2>

          {approvals.length === 0 ? (
            <div className="glass-panel" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>
              <CheckCircle size={40} className="text-profit" style={{ marginBottom: '12px', display: 'inline-block' }} />
              <div style={{ fontSize: '1rem', fontWeight: 'bold', color: '#fff' }}>Fila Limpa!</div>
              <p style={{ fontSize: '0.8rem', marginTop: '4px' }}>Todas as recomendações de IA foram processadas com sucesso pelo proprietário.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {approvals.map((item) => {
                const isEditing = editingId === item.id;
                
                return (
                  <div 
                    key={item.id} 
                    className="glass-panel" 
                    style={{ 
                      padding: '24px', 
                      borderLeft: '4px solid var(--neon-purple)', 
                      transition: 'var(--transition-smooth)',
                      position: 'relative'
                    }}
                  >
                    
                    {/* Badge and Channel */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                      <span className="text-neon-purple" style={{ fontSize: '0.75rem', fontWeight: 'bold', background: 'rgba(157, 78, 237, 0.08)', padding: '4px 8px', borderRadius: '6px', border: '1px solid rgba(157, 78, 237, 0.2)' }}>
                        {item.agent}
                      </span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 'bold' }}>
                        Canal: {item.channel}
                      </span>
                    </div>

                    {/* Affected Product & Action */}
                    <div style={{ marginBottom: '14px' }}>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Produto Afetado</span>
                      <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff', marginTop: '2px' }}>{item.product || 'Moletom / Camiseta Streetwear'}</h3>
                    </div>

                    {/* AI Reasoning justification */}
                    <div style={{ background: 'rgba(7,6,15,0.4)', border: '1px solid var(--border-light)', padding: '12px 16px', borderRadius: '10px', marginBottom: '16px' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--neon-cyan)', display: 'block', marginBottom: '4px' }}>
                        Raciocínio Analítico da IA:
                      </span>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-primary)', lineHeight: '1.4' }}>
                        {item.reasoning}
                      </p>
                    </div>

                    {/* Recommendation parameters & target impact */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 0.8fr', gap: '16px', marginBottom: '20px', fontSize: '0.8rem' }}>
                      <div>
                        <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.7rem' }}>Ação Proposta</span>
                        <strong className="text-neon-cyan" style={{ fontSize: '0.85rem' }}>{item.suggestion || item.description}</strong>
                      </div>
                      <div>
                        <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.7rem' }}>Impacto Estimado</span>
                        <strong className="text-profit" style={{ fontSize: '0.85rem' }}>{item.impact || '+4 Pedidos/dia'}</strong>
                      </div>
                      <div>
                        <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.7rem' }}>Fator de Risco</span>
                        <strong className={item.risk === 'Baixo' ? 'text-profit' : 'text-warning'} style={{ fontSize: '0.85rem' }}>
                          {item.risk || 'Baixo'}
                        </strong>
                      </div>
                    </div>

                    {/* Dynamic Edit Panel Drawer */}
                    {isEditing && (
                      <div style={{ background: 'rgba(157, 78, 237, 0.03)', border: '1px solid rgba(157, 78, 237, 0.25)', padding: '16px', borderRadius: '12px', marginBottom: '20px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                          <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--neon-purple)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <Edit3 size={14} /> Ajustar Sugestão de Orçamento
                          </span>
                          <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--neon-cyan)' }}>
                            R$ {parseFloat(editedBudget).toFixed(2)}/dia
                          </span>
                        </div>

                        <input 
                          type="range"
                          min="10"
                          max="250"
                          step="1"
                          value={editedBudget}
                          onChange={(e) => setEditedBudget(e.target.value)}
                          style={{ width: '100%', accentColor: 'var(--neon-purple)', marginBottom: '14px' }}
                        />

                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                          <button 
                            onClick={() => setEditingId(null)} 
                            className="btn-secondary" 
                            style={{ padding: '6px 12px', fontSize: '0.75rem' }}
                          >
                            Cancelar
                          </button>
                          <button 
                            onClick={() => handleSaveEdit(item.id)} 
                            className="btn-premium" 
                            style={{ padding: '6px 12px', fontSize: '0.75rem', background: 'linear-gradient(135deg, var(--neon-purple) 0%, var(--neon-pink) 100%)', boxShadow: '0 0 10px rgba(157, 78, 237, 0.2)' }}
                          >
                            Salvar e Executar
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Action buttons (Never execute without approval workflow) */}
                    <div style={{ display: 'flex', gap: '10px' }}>
                      
                      <button 
                        onClick={() => approveApproval(item.id)} 
                        disabled={isEditing}
                        className="btn-premium" 
                        style={{ 
                          flexGrow: 1, 
                          padding: '10px', 
                          fontSize: '0.8rem', 
                          background: 'linear-gradient(135deg, var(--profit-green) 0%, #059669 100%)', 
                          boxShadow: '0 0 10px rgba(16, 185, 129, 0.1)' 
                        }}
                      >
                        <CheckCircle size={14} /> Aprovar Recomendações
                      </button>

                      <button 
                        onClick={() => handleStartEdit(item)}
                        disabled={isEditing}
                        className="btn-secondary" 
                        style={{ 
                          flexGrow: 0.5, 
                          padding: '10px', 
                          fontSize: '0.8rem',
                          borderColor: 'var(--border-light)',
                          color: '#fff',
                          gap: '6px'
                        }}
                      >
                        <Edit size={14} className="text-neon-cyan" /> Editar Parâmetros
                      </button>

                      <button 
                        onClick={() => rejectApproval(item.id)} 
                        disabled={isEditing}
                        className="btn-secondary" 
                        style={{ 
                          flexGrow: 0.5, 
                          padding: '10px', 
                          fontSize: '0.8rem',
                          borderColor: 'var(--border-light)',
                          color: 'var(--risk-red)',
                          gap: '6px'
                        }}
                      >
                        <XCircle size={14} /> Recusar
                      </button>

                    </div>

                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Column: Queue Execution Audit & History logs */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldCheck size={18} className="text-neon-cyan" /> Histórico & Auditoria AI
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: '2px' }}>
              Registro de decisões manuais e trilhas de auditoria das ações propostas pela IA.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '420px', overflowY: 'auto' }}>
            {resolvedApprovals.length === 0 ? (
              <div style={{ padding: '20px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                Nenhuma ação processada nesta sessão ainda.
              </div>
            ) : (
              resolvedApprovals.map((log) => {
                const isApproved = log.status === 'approved';
                return (
                  <div 
                    key={log.id} 
                    style={{ 
                      padding: '12px', 
                      background: 'rgba(255,255,255,0.01)', 
                      border: '1px solid var(--border-light)', 
                      borderRadius: '10px',
                      fontSize: '0.8rem' 
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <span className="text-neon-cyan" style={{ fontWeight: 'bold' }}>{log.agent}</span>
                      <span style={{ 
                        fontSize: '0.7rem', 
                        fontWeight: 'bold', 
                        padding: '2px 6px', 
                        borderRadius: '4px',
                        background: isApproved ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                        color: isApproved ? 'var(--profit-green)' : 'var(--risk-red)'
                      }}>
                        {log.title.includes('Editado') ? 'APROVADO C/ EDIÇÃO' : (isApproved ? 'APROVADO' : 'RECUSADO')}
                      </span>
                    </div>

                    <strong style={{ color: '#fff', display: 'block', marginBottom: '4px' }}>{log.title}</strong>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', lineHeight: '1.3' }}>{log.description}</p>
                    
                    <div style={{ borderTop: '1px solid rgba(255,255,255,0.02)', marginTop: '8px', paddingTop: '6px', display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem', color: 'var(--text-muted)' }}>
                      <span>Canal: {log.channel}</span>
                      <span>Assinado por: Proprietário (2FA)</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid var(--border-light)', padding: '12px', borderRadius: '10px', fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: 'auto' }}>
            <span style={{ fontWeight: 'bold', color: 'var(--text-primary)', display: 'block', marginBottom: '4px' }}>Auditoria de Conformidade</span>
            Todas as ações críticas exigem governança e assinatura por chave criptográfica proprietária para garantir segurança financeira total.
          </div>

        </div>

      </div>

    </div>
  );
}
