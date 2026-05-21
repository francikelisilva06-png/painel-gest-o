import React, { useState } from 'react';
import { 
  Settings as SettingsIcon, ShieldCheck, Database, Key, 
  AlertTriangle, Save, RefreshCw, Sliders 
} from 'lucide-react';
import { useStore } from '../store';

export default function Settings() {
  const { 
    targetRoas, 
    targetMargin, 
    setStrategicSettings 
  } = useStore();

  const [roas, setRoas] = useState(targetRoas || 3.5);
  const [margin, setMargin] = useState(targetMargin || 20.0);
  const [maxCpa, setMaxCpa] = useState(15.00);
  
  // API Webhook States
  const [webhookUrl, setWebhookUrl] = useState('https://api.partnerai.commerce/v5/webhook/shopee');
  const [sandboxToken, setSandboxToken] = useState('sandbox_token_jwt_9d4edd_00f2fe');
  const [autoSync, setAutoSync] = useState(true);
  const [governanceMode, setGovernanceMode] = useState('Analyze + Execute With Approval');
  
  const [statusMessage, setStatusMessage] = useState('');

  const handleSave = (e) => {
    e.preventDefault();
    setStrategicSettings({
      targetRoas: parseFloat(roas),
      targetMargin: parseFloat(margin)
    });
    setStatusMessage('Configurações salvas com sucesso! Sócio AI atualizado.');
    setTimeout(() => setStatusMessage(''), 3000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '4px' }}>
            Configurações <span className="text-neon-cyan">• Settings</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Gerencie limites operacionais de CPA, chaves sandbox de webhooks e regras de governança da IA.
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 12px', background: 'rgba(0, 242, 254, 0.05)', border: '1px solid rgba(0, 242, 254, 0.15)', borderRadius: '10px', fontSize: '0.8rem', color: 'var(--neon-cyan)' }}>
          <ShieldCheck size={14} /> Chave Criptográfica Ativa
        </div>
      </div>

      {statusMessage && (
        <div className="glass-panel" style={{ padding: '12px 20px', borderLeft: '4px solid var(--profit-green)', color: 'var(--profit-green)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <ShieldCheck size={16} />
          {statusMessage}
        </div>
      )}

      {/* Grid of Sections */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '24px' }}>
        
        {/* Left Column - Governance Controls */}
        <form onSubmit={handleSave} className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <Sliders size={18} className="text-neon-cyan" /> Limites Estratégicos & Metas
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
              Defina os targets financeiros que calibrarão as análises do Profit Guardian e dos Agentes.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            
            {/* Target ROAS */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>ROAS Mínimo Alvo (Global)</label>
                <span className="text-neon-cyan" style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>{parseFloat(roas).toFixed(1)}x</span>
              </div>
              <input 
                type="range"
                min="1.5"
                max="6.0"
                step="0.1"
                value={roas}
                onChange={(e) => setRoas(e.target.value)}
                style={{ width: '100%', accentColor: 'var(--neon-cyan)' }}
              />
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Campanhas abaixo desse ROAS dispararão avisos de pausa imediatos na AI Queue.</span>
            </div>

            {/* Target CPA */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>CPA Máximo Permitido</label>
                <span className="text-neon-purple" style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>R$ {parseFloat(maxCpa).toFixed(2)}</span>
              </div>
              <input 
                type="range"
                min="5.00"
                max="40.00"
                step="0.50"
                value={maxCpa}
                onChange={(e) => setMaxCpa(e.target.value)}
                style={{ width: '100%', accentColor: 'var(--neon-purple)' }}
              />
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Custo por Aquisição teto para evitar vazamento em orçamentos.</span>
            </div>

            {/* Target Margin */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>Margem de Lucro Líquido Mínima</label>
                <span className="text-neon-pink" style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>{parseFloat(margin).toFixed(1)}%</span>
              </div>
              <input 
                type="range"
                min="5"
                max="50"
                step="0.5"
                value={margin}
                onChange={(e) => setMargin(e.target.value)}
                style={{ width: '100%', accentColor: 'var(--neon-pink)' }}
              />
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Alerta se a margem real de produtos em catalogação cair abaixo do limite.</span>
            </div>

          </div>

          <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '20px', display: 'flex', justifyContent: 'flex-end' }}>
            <button type="submit" className="btn-premium" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Save size={16} /> Salvar Parâmetros Estratégicos
            </button>
          </div>

        </form>

        {/* Right Column - Integrations / Webhook details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Webhook Connection sandbox */}
          <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Key size={18} className="text-neon-purple" /> Integrações & Webhooks
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', marginTop: '2px' }}>
                Credenciais de sincronização sandbox com canais externos.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.8rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '6px', color: 'var(--text-secondary)' }}>Webhook URL (Shopee API v2)</label>
                <input 
                  type="text" 
                  value={webhookUrl}
                  onChange={(e) => setWebhookUrl(e.target.value)}
                  className="form-select"
                  style={{ width: '100%', padding: '8px', fontSize: '0.75rem' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '6px', color: 'var(--text-secondary)' }}>Sandbox Token JWT</label>
                <input 
                  type="password" 
                  value={sandboxToken}
                  onChange={(e) => setSandboxToken(e.target.value)}
                  className="form-select"
                  style={{ width: '100%', padding: '8px', fontSize: '0.75rem', fontFamily: 'monospace' }}
                />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--border-light)' }}>
                <span>Auto-Sync Webhooks</span>
                <input 
                  type="checkbox"
                  checked={autoSync}
                  onChange={(e) => setAutoSync(e.target.checked)}
                  style={{ accentColor: 'var(--neon-purple)', width: '16px', height: '16px' }}
                />
              </div>
            </div>

          </div>

          {/* Mode Controls */}
          <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Database size={18} className="text-neon-pink" /> Regras de Governança
              </h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.8rem' }}>
              <div 
                onClick={() => setGovernanceMode('Analyze + Execute With Approval')}
                style={{ 
                  padding: '12px', 
                  border: governanceMode === 'Analyze + Execute With Approval' ? '1px solid var(--neon-pink)' : '1px solid var(--border-light)', 
                  borderRadius: '10px', 
                  background: 'rgba(255,255,255,0.01)',
                  cursor: 'pointer' 
                }}
              >
                <div style={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px', color: '#fff' }}>
                  <ShieldCheck size={14} className="text-neon-pink" /> Analyze + Execute With Approval
                </div>
                <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                  Modo padrão recomendando. Ações de orçamento e preços requerem aprovação do proprietário com sliders interativos.
                </p>
              </div>

              <div 
                style={{ 
                  padding: '12px', 
                  border: '1px solid var(--border-light)', 
                  borderRadius: '10px', 
                  background: 'rgba(255,255,255,0.01)',
                  opacity: 0.5,
                  cursor: 'not-allowed'
                }}
              >
                <div style={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <AlertTriangle size={14} /> Full Autonomous (Bloqueado)
                </div>
                <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                  A IA executa lances livremente. Bloqueado temporariamente sob as regras de conformidade da Phase 3.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
