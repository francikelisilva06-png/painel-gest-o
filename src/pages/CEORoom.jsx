import React, { useState } from 'react';
import { 
  ShieldAlert, Brain, Award, Settings, Save, 
  RefreshCw, CheckCircle2, Zap, AlertTriangle 
} from 'lucide-react';

export default function CEORoom({ 
  memoryLogs, 
  onSaveSettings 
}) {
  const [founderMode, setFounderMode] = useState(true);
  const [successMsg, setSuccessMsg] = useState('');
  
  // Settings Form State
  const [targetRoas, setTargetRoas] = useState('3.5');
  const [targetMargin, setTargetMargin] = useState('20');
  const [maxDailyBudget, setMaxDailyBudget] = useState('500.00');
  const [syncInterval, setSyncInterval] = useState('15');

  const handleSave = (e) => {
    e.preventDefault();
    onSaveSettings({
      targetRoas: parseFloat(targetRoas),
      targetMargin: parseFloat(targetMargin),
      maxDailyBudget: parseFloat(maxDailyBudget),
      syncInterval: parseInt(syncInterval)
    });
    setSuccessMsg('Configurações estratégicas e restrições de IA salvas com sucesso!');
    setTimeout(() => {
      setSuccessMsg('');
    }, 4000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '4px' }}>
            CEO Room <span className="text-neon-cyan">• Founder Mode</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Painel executivo do proprietário. Alinhamento estratégico de lances, metas e memória corporativa.
          </p>
        </div>
        
        {/* Founder Mode Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(255,255,255,0.02)', padding: '6px 12px', borderRadius: '10px', border: '1px solid var(--border-light)' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-secondary)' }}>Founder Mode</span>
          <button 
            onClick={() => setFounderMode(!founderMode)}
            style={{ 
              width: '40px', 
              height: '20px', 
              borderRadius: '10px', 
              background: founderMode ? 'var(--neon-cyan)' : 'rgba(255,255,255,0.1)',
              border: 'none',
              cursor: 'pointer',
              position: 'relative',
              transition: 'var(--transition-smooth)'
            }}
          >
            <div style={{ 
              width: '16px', 
              height: '16px', 
              borderRadius: '50%', 
              background: '#07060f',
              position: 'absolute',
              top: '2px',
              left: founderMode ? '22px' : '2px',
              transition: 'var(--transition-smooth)'
            }} />
          </button>
        </div>
      </div>

      {/* Success Notification */}
      {successMsg && (
        <div style={{ background: 'rgba(16, 185, 129, 0.05)', border: '1px solid var(--profit-green)', color: 'var(--text-primary)', padding: '16px', borderRadius: '12px', display: 'flex', gap: '12px', alignItems: 'center' }}>
          <CheckCircle2 className="text-profit" size={20} />
          <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{successMsg}</span>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1.2fr', gap: '24px' }}>
        
        {/* Left: Memory Engine & Constraints */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Executive Memory Logs */}
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <Brain size={18} className="text-neon-cyan" /> Executive Memory Engine
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '20px' }}>
              Registro persistente de aprendizados corporativos da IA. Evita a repetição de erros operacionais e grava estratégias de conversão.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {memoryLogs.map((log) => (
                <div 
                  key={log.id} 
                  style={{ 
                    padding: '14px', 
                    background: log.type === 'error_prevented' ? 'rgba(239, 68, 68, 0.02)' : 'rgba(16, 185, 129, 0.02)', 
                    border: '1px solid',
                    borderColor: log.type === 'error_prevented' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                    borderRadius: '10px'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <span className="command-badge" style={{ 
                      borderColor: log.type === 'error_prevented' ? 'var(--risk-red)' : 'var(--profit-green)', 
                      color: log.type === 'error_prevented' ? 'var(--risk-red)' : 'var(--profit-green)',
                      fontSize: '0.65rem'
                    }}>
                      {log.type === 'error_prevented' ? 'ERRO EVITADO' : 'ESTRATÉGIA VENCEDORA'}
                    </span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{log.timestamp}</span>
                  </div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{log.title}</div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px', lineHeight: '1.4' }}>
                    {log.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Strategic Constraints Form */}
          {founderMode && (
            <div className="glass-panel" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <Settings size={18} className="text-neon-purple" /> Regras Estratégicas e Diretrizes de IA
              </h3>

              <form onSubmit={handleSave} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Meta de ROAS Operacional Mínimo</label>
                  <input 
                    type="number" 
                    value={targetRoas} 
                    onChange={(e) => setTargetRoas(e.target.value)} 
                    className="form-input" 
                    step="0.1" 
                    required
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Margem Líquida Alvo (%)</label>
                  <input 
                    type="number" 
                    value={targetMargin} 
                    onChange={(e) => setTargetMargin(e.target.value)} 
                    className="form-input" 
                    required
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Orçamento Diário Máximo por Conta (R$)</label>
                  <input 
                    type="number" 
                    value={maxDailyBudget} 
                    onChange={(e) => setMaxDailyBudget(e.target.value)} 
                    className="form-input" 
                    step="50" 
                    required
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Frequência de Varredura API (Minutos)</label>
                  <select 
                    value={syncInterval} 
                    onChange={(e) => setSyncInterval(e.target.value)} 
                    className="form-select"
                  >
                    <option value="5">A cada 5 min (Alta Latência)</option>
                    <option value="15">A cada 15 min (Recomendado)</option>
                    <option value="60">A cada 1 hora</option>
                  </select>
                </div>

                <div style={{ gridColumn: 'span 2', display: 'flex', justifyContent: 'flex-end', marginTop: '8px' }}>
                  <button type="submit" className="btn-premium">
                    <Save size={16} /> Salvar Regras de Governança
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Right: Operations Safety Center */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '16px' }}>
              <ShieldAlert size={16} className="text-risk" /> Protocolos de Segurança AI
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.8rem' }}>
              <div style={{ padding: '10px', background: 'rgba(255,255,255,0.01)', border: '1px solid var(--border-light)', borderRadius: '6px', display: 'flex', justifyContent: 'space-between' }}>
                <span>Aprovação Crítica Obrigatória</span>
                <span className="text-profit" style={{ fontWeight: 'bold' }}>ATIVADO</span>
              </div>
              <div style={{ padding: '10px', background: 'rgba(255,255,255,0.01)', border: '1px solid var(--border-light)', borderRadius: '6px', display: 'flex', justifyContent: 'space-between' }}>
                <span>Proteção de Margem vs Faturamento</span>
                <span className="text-profit" style={{ fontWeight: 'bold' }}>ATIVADO</span>
              </div>
              <div style={{ padding: '10px', background: 'rgba(255,255,255,0.01)', border: '1px solid var(--border-light)', borderRadius: '6px', display: 'flex', justifyContent: 'space-between' }}>
                <span>Bloqueio de Pausa de Best Sellers</span>
                <span className="text-profit" style={{ fontWeight: 'bold' }}>ATIVADO</span>
              </div>
            </div>
            
            <div style={{ background: 'rgba(239, 68, 68, 0.02)', padding: '12px', borderRadius: '8px', border: '1px dashed rgba(239, 68, 68, 0.2)', fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', gap: '8px', marginTop: '16px' }}>
              <AlertTriangle size={14} className="text-risk" style={{ flexShrink: 0 }} />
              <span>A IA do PartnerAI opera sob governança estrita e está impedida de pausar anúncios com ROAS &gt; 3.5x sem anuência manual.</span>
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '16px' }}>
              <RefreshCw size={16} className="text-neon-cyan" /> Sincronizadores Ativos
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>Shopee Conta 1 API:</span>
                <span className="text-profit" style={{ fontWeight: 'bold' }}>Conectado (Saudável)</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>Shopee Conta 2 API:</span>
                <span className="text-profit" style={{ fontWeight: 'bold' }}>Conectado (Saudável)</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>Shopee Conta 3 API:</span>
                <span className="text-profit" style={{ fontWeight: 'bold' }}>Conectado (Saudável)</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>TikTok Shop API:</span>
                <span className="text-profit" style={{ fontWeight: 'bold' }}>Conectado (Saudável)</span>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
