import React, { useState } from 'react';
import { 
  BarChart3, TrendingUp, Target, Plus, AlertCircle, 
  HelpCircle, Sparkles, Send, CheckCircle2 
} from 'lucide-react';

export default function AdsManager({ 
  campaigns, 
  onCreateCampaignRequest, 
  activeChannel,
  products
}) {
  const [activeTab, setActiveTab] = useState('all'); // all, shopee1, shopee2, shopee3, tiktok
  const [showWizard, setShowWizard] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  // Wizard state
  const [camName, setCamName] = useState('');
  const [camChannel, setCamChannel] = useState('Shopee Conta 1');
  const [camProduct, setCamProduct] = useState('Camiseta Streetwear Heavy Black');
  const [camBudget, setCamBudget] = useState('30.00');
  const [camTargetRoas, setCamTargetRoas] = useState('3.8');

  // Stats filter
  const channelsStats = {
    'Shopee Conta 1': { budget: 'R$ 80,00', roas: '3.1x', ctr: '2.5%', cpa: 'R$ 13,20' },
    'Shopee Conta 2': { budget: 'R$ 60,00', roas: '4.2x', ctr: '3.1%', cpa: 'R$ 10,80' },
    'Shopee Conta 3': { budget: 'R$ 45,00', roas: '2.9x', ctr: '2.2%', cpa: 'R$ 15,50' },
    'TikTok Shop': { budget: 'R$ 120,00', roas: '3.6x', ctr: '3.4%', cpa: 'R$ 11,90' }
  };

  const filteredCampaigns = campaigns.filter(c => {
    if (activeTab === 'all') return true;
    if (activeTab === 'shopee1') return c.channel === 'Shopee Conta 1';
    if (activeTab === 'shopee2') return c.channel === 'Shopee Conta 2';
    if (activeTab === 'shopee3') return c.channel === 'Shopee Conta 3';
    if (activeTab === 'tiktok') return c.channel === 'TikTok Shop';
    return true;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!camName) return;

    onCreateCampaignRequest({
      name: camName,
      channel: camChannel,
      product: camProduct,
      budget: parseFloat(camBudget),
      targetRoas: parseFloat(camTargetRoas)
    });

    setSuccessMsg(`Ação enviada para a central! Campanha "${camName}" aguarda aprovação no Mission Control.`);
    setCamName('');
    setShowWizard(false);
    setTimeout(() => {
      setSuccessMsg('');
    }, 6000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '4px' }}>
            Ads Manager <span className="text-neon-cyan">• Campanhas</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Controle de orçamento e laboratório de otimização de tráfego pago integrado.
          </p>
        </div>
        <button onClick={() => setShowWizard(!showWizard)} className="btn-premium">
          <Plus size={16} /> Laboratório de Campanhas
        </button>
      </div>

      {/* Success Banner */}
      {successMsg && (
        <div style={{ background: 'rgba(16, 185, 129, 0.05)', border: '1px solid var(--profit-green)', color: 'var(--text-primary)', padding: '16px', borderRadius: '12px', display: 'flex', gap: '12px', alignItems: 'center' }}>
          <CheckCircle2 className="text-profit" size={20} />
          <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{successMsg}</span>
        </div>
      )}

      {/* Interactive Tabs */}
      <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--border-light)', paddingBottom: '12px' }}>
        <button onClick={() => setActiveTab('all')} className={`btn-secondary ${activeTab === 'all' ? 'text-neon-cyan' : ''}`} style={{ padding: '8px 16px', border: activeTab === 'all' ? '1px solid var(--neon-cyan)' : '1px solid var(--border-light)' }}>
          Todos os Canais
        </button>
        <button onClick={() => setActiveTab('shopee1')} className={`btn-secondary ${activeTab === 'shopee1' ? 'text-neon-cyan' : ''}`} style={{ padding: '8px 16px', border: activeTab === 'shopee1' ? '1px solid var(--neon-cyan)' : '1px solid var(--border-light)' }}>
          Shopee Conta 1
        </button>
        <button onClick={() => setActiveTab('shopee2')} className={`btn-secondary ${activeTab === 'shopee2' ? 'text-neon-cyan' : ''}`} style={{ padding: '8px 16px', border: activeTab === 'shopee2' ? '1px solid var(--neon-cyan)' : '1px solid var(--border-light)' }}>
          Shopee Conta 2
        </button>
        <button onClick={() => setActiveTab('shopee3')} className={`btn-secondary ${activeTab === 'shopee3' ? 'text-neon-cyan' : ''}`} style={{ padding: '8px 16px', border: activeTab === 'shopee3' ? '1px solid var(--neon-cyan)' : '1px solid var(--border-light)' }}>
          Shopee Conta 3
        </button>
        <button onClick={() => setActiveTab('tiktok')} className={`btn-secondary ${activeTab === 'tiktok' ? 'text-neon-cyan' : ''}`} style={{ padding: '8px 16px', border: activeTab === 'tiktok' ? '1px solid var(--neon-cyan)' : '1px solid var(--border-light)' }}>
          TikTok Shop
        </button>
      </div>

      {/* Campaign Wizard Card */}
      {showWizard && (
        <div className="glass-panel" style={{ padding: '24px', border: '1px solid var(--border-active)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={18} className="text-neon-cyan" /> Campaign Lab • Gerador IA de Campanhas
            </h3>
            <span className="command-badge" style={{ borderColor: 'var(--neon-cyan)', color: 'var(--neon-cyan)' }}>Creative Agent Ativo</span>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            
            {/* Form Fields */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Nome da Campanha</label>
                <input 
                  type="text" 
                  value={camName} 
                  onChange={(e) => setCamName(e.target.value)} 
                  placeholder="ex: Campanha Moletom Streetwear Inverno" 
                  className="form-input" 
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Canal de Venda</label>
                  <select value={camChannel} onChange={(e) => setCamChannel(e.target.value)} className="form-select">
                    <option value="Shopee Conta 1">Shopee Conta 1</option>
                    <option value="Shopee Conta 2">Shopee Conta 2</option>
                    <option value="Shopee Conta 3">Shopee Conta 3</option>
                    <option value="TikTok Shop">TikTok Shop</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Produto Vinculado</label>
                  <select value={camProduct} onChange={(e) => setCamProduct(e.target.value)} className="form-select">
                    {products.map((p, idx) => (
                      <option key={idx} value={p.name}>{p.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Orçamento Diário (R$)</label>
                  <input 
                    type="number" 
                    value={camBudget} 
                    onChange={(e) => setCamBudget(e.target.value)} 
                    placeholder="30.00" 
                    className="form-input" 
                    min="10" 
                    step="5"
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Meta de ROAS</label>
                  <input 
                    type="number" 
                    value={camTargetRoas} 
                    onChange={(e) => setCamTargetRoas(e.target.value)} 
                    placeholder="3.8" 
                    className="form-input" 
                    step="0.1"
                  />
                </div>
              </div>
            </div>

            {/* AI Predictions Frame */}
            <div style={{ background: 'rgba(7, 6, 15, 0.4)', border: '1px solid var(--border-light)', borderRadius: '12px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--neon-purple)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Sparkles size={14} /> Pré-visualização Otimizada pelo Ads Agent
              </div>

              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Ao criar a campanha, o Creative Agent gera automaticamente as seguintes sugestões estruturadas de anúncio:
              </div>

              <div style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.03)', padding: '10px', borderRadius: '8px', fontSize: '0.75rem' }}>
                <strong>Título IA:</strong> [PROMOÇÃO] Moletom Streetwear {camProduct.split(' ')[2] || 'Heavy'} - Algodão Premium Acid Wash
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: '0.75rem' }}>
                <div style={{ padding: '8px', background: 'rgba(16, 185, 129, 0.02)', border: '1px solid rgba(16, 185, 129, 0.1)', borderRadius: '6px' }}>
                  <span className="text-profit" style={{ fontWeight: 'bold' }}>CTR Esperado</span>
                  <div style={{ fontSize: '1rem', fontWeight: 'bold', marginTop: '2px' }}>3.2%</div>
                </div>
                <div style={{ padding: '8px', background: 'rgba(0, 242, 254, 0.02)', border: '1px solid rgba(0, 242, 254, 0.1)', borderRadius: '6px' }}>
                  <span className="text-neon-cyan" style={{ fontWeight: 'bold' }}>ROAS Previsto</span>
                  <div style={{ fontSize: '1rem', fontWeight: 'bold', marginTop: '2px' }}>{camTargetRoas}x</div>
                </div>
              </div>

              <div style={{ marginTop: 'auto', display: 'flex', gap: '10px' }}>
                <button type="button" onClick={() => setShowWizard(false)} className="btn-secondary" style={{ width: '40%', padding: '8px' }}>
                  Cancelar
                </button>
                <button type="submit" className="btn-premium" style={{ width: '60%', padding: '8px' }}>
                  <Send size={14} /> Solicitar Aprovação
                </button>
              </div>
            </div>

          </form>
        </div>
      )}

      {/* Grid of channels performance */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
        {Object.entries(channelsStats).map(([name, stats]) => (
          <div key={name} className="glass-panel" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>{name}</span>
              <span className="glowing-dot green"></span>
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Orçamento Diário: {stats.budget}</div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '6px', borderTop: '1px solid rgba(255,255,255,0.03)', paddingTop: '8px', marginTop: '4px', textAlign: 'center' }}>
              <div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>ROAS</div>
                <div className="text-neon-cyan" style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>{stats.roas}</div>
              </div>
              <div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>CTR</div>
                <div style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>{stats.ctr}</div>
              </div>
              <div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>CPA</div>
                <div className="text-risk" style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>{stats.cpa}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Active Campaigns Table */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '16px' }}>
          Campanhas Otimizadas Ativas ({filteredCampaigns.length})
        </h3>
        
        <table className="premium-table">
          <thead>
            <tr>
              <th>Nome da Campanha</th>
              <th>Canal</th>
              <th>Orçamento Diário</th>
              <th>Status</th>
              <th>CTR</th>
              <th>CPA</th>
              <th>ROAS Atual</th>
              <th>Ações Recomendadas</th>
            </tr>
          </thead>
          <tbody>
            {filteredCampaigns.map((c) => (
              <tr key={c.id}>
                <td style={{ fontWeight: 600 }}>{c.name}</td>
                <td>{c.channel}</td>
                <td>R$ {c.budget.toFixed(2)}</td>
                <td>
                  <span style={{ 
                    background: c.status === 'active' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)', 
                    color: c.status === 'active' ? 'var(--profit-green)' : 'var(--risk-red)',
                    padding: '4px 8px',
                    borderRadius: '6px',
                    fontSize: '0.75rem',
                    fontWeight: 600
                  }}>
                    {c.status === 'active' ? 'Ativo' : 'Pausado'}
                  </span>
                </td>
                <td>{c.ctr.toFixed(2)}%</td>
                <td>R$ {c.cpa.toFixed(2)}</td>
                <td className="text-neon-cyan" style={{ fontWeight: 700 }}>{c.roas.toFixed(1)}x</td>
                <td>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontStyle: 'italic' }}>
                    {c.roas >= 3.8 ? 'Scale (+15% orçamento recomendado)' : c.roas <= 2.5 ? 'Pausar (CPA alto)' : 'Estável'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}
