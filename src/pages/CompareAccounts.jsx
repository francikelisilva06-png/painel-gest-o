import React, { useState, useEffect } from 'react';
import { 
  BarChart3, TrendingUp, DollarSign, AlertTriangle, ShieldCheck, 
  HelpCircle, Percent, ShoppingBag, ArrowUpRight, Plus, RefreshCw, Zap
} from 'lucide-react';
import { useStore } from '../store';

export default function CompareAccounts() {
  const { products, connections, ordersToday, profitToday, revenueToday } = useStore();

  // --- 1. Account Comparison States & Mock Calculations ---
  // To keep data high-fidelity and integrated, we map stats for each source
  const accountStats = {
    'Shopee Conta 1': {
      status: connections['Shopee Conta 1']?.status || 'connected',
      orders: Math.round(ordersToday * 0.45),
      revenue: revenueToday * 0.42,
      profit: ordersToday * 0.45 * 8.00,
      cpa: 10.80,
      roas: 4.2,
      spend: (revenueToday * 0.42) / 4.2,
      margin: 18.5
    },
    'Shopee Conta 2': {
      status: connections['Shopee Conta 2']?.status || 'connected',
      orders: Math.round(ordersToday * 0.35),
      revenue: revenueToday * 0.38,
      profit: ordersToday * 0.35 * 8.50,
      cpa: 9.50,
      roas: 4.8,
      spend: (revenueToday * 0.38) / 4.8,
      margin: 21.0
    },
    'Shopee Conta 3': {
      status: connections['Shopee Conta 3']?.status || 'connected',
      orders: Math.round(ordersToday * 0.10),
      revenue: revenueToday * 0.08,
      profit: ordersToday * 0.10 * 4.50,
      cpa: 22.40,
      roas: 1.8,
      spend: (revenueToday * 0.08) / 1.8,
      margin: 3.5
    },
    'TikTok Shop': {
      status: connections['TikTok Shop']?.status || 'connected',
      orders: Math.round(ordersToday * 0.10),
      revenue: revenueToday * 0.12,
      profit: ordersToday * 0.10 * 8.00,
      cpa: 11.90,
      roas: 3.6,
      spend: (revenueToday * 0.12) / 3.6,
      margin: 16.8
    }
  };

  const accounts = Object.keys(accountStats);
  const maxRevenue = Math.max(...accounts.map(acc => accountStats[acc].revenue));

  // --- 2. Break-Even Simulator States ---
  const [selectedCategory, setSelectedCategory] = useState('Camisetas');
  const [unitCost, setUnitCost] = useState(15.00); // R$
  const [commissionPercent, setCommissionPercent] = useState(19.0); // %
  const [targetCpa, setTargetCpa] = useState(12.00); // R$
  const [simulatedPrice, setSimulatedPrice] = useState(59.90); // R$

  // Presets trigger - Maximum 3 clicks rules
  const applyPreset = (category) => {
    setSelectedCategory(category);
    if (category === 'Camisetas') {
      setUnitCost(15.00);
      setTargetCpa(12.00);
      setSimulatedPrice(59.90);
    } else if (category === 'Bermudas') {
      setUnitCost(22.00);
      setTargetCpa(14.00);
      setSimulatedPrice(79.90);
    } else if (category === 'Moletons') {
      setUnitCost(38.00);
      setTargetCpa(20.00);
      setSimulatedPrice(129.90);
    }
  };

  // Calculations for Simulator
  const commissionRatio = commissionPercent / 100;
  
  // Formula: BreakEvenPrice = (UnitCost + CPA) / (1 - CommissionRatio)
  const breakEvenPrice = (unitCost + targetCpa) / (1 - commissionRatio);
  const targetRoas = targetCpa > 0 ? (breakEvenPrice / targetCpa) : 0;

  // Analysis at Simulated Price
  const simulatedCommission = simulatedPrice * commissionRatio;
  const simulatedProfit = simulatedPrice - simulatedCommission - unitCost - targetCpa;
  const simulatedMarginPercent = simulatedPrice > 0 ? (simulatedProfit / simulatedPrice) * 100 : 0;
  const simulatedRoas = targetCpa > 0 ? (simulatedPrice / targetCpa) : 0;

  // Feasibility status badge helper
  const getViabilityStatus = () => {
    if (simulatedMarginPercent >= 20) return { label: 'Excelente Viabilidade', class: 'text-profit', dotClass: 'green', desc: 'SKU altamente lucrativo sob este CPA e comissão.' };
    if (simulatedMarginPercent > 0) return { label: 'Margem Apertada', class: 'text-warning', dotClass: 'yellow', desc: 'Lucro real residual. Recomenda-se reduzir CPA ou otimizar custo de tecido.' };
    return { label: 'Risco de Prejuízo', class: 'text-risk', dotClass: 'red', desc: 'Preço de venda abaixo do ponto de equilíbrio considerando a comissão do canal.' };
  };

  const viability = getViabilityStatus();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Page Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '4px' }}>
            Compare Contas <span className="text-neon-cyan">& Simulator</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Mapeamento multicanais e simulador de ponto de equilíbrio orientado à margem real (Streetwear Edition).
          </p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={() => applyPreset('Camisetas')} className="btn-secondary" style={{ padding: '8px 12px', fontSize: '0.8rem' }}>
            Template Streetwear
          </button>
        </div>
      </div>

      {/* Grid: Side-by-Side Channels Metrics Matrix */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
        {accounts.map((acc) => {
          const stats = accountStats[acc];
          const isConnected = stats.status === 'connected';
          return (
            <div 
              key={acc} 
              className="glass-panel" 
              style={{ 
                padding: '20px', 
                border: isConnected ? '1px solid rgba(0, 242, 254, 0.12)' : '1px solid rgba(255,255,255,0.05)',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <span style={{ fontSize: '0.95rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <ShoppingBag size={15} className="text-neon-cyan" /> {acc}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                  <span className={`glowing-dot ${isConnected ? 'green' : 'red'}`}></span>
                  {isConnected ? 'Sincronizado' : 'Offline'}
                </span>
              </div>

              {/* Financial Metrics Stack */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Faturamento</span>
                  <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>R$ {stats.revenue.toFixed(2)}</div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', borderTop: '1px solid var(--border-light)', paddingTop: '10px' }}>
                  <div>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Lucro Real</span>
                    <div style={{ fontSize: '0.9rem', fontWeight: 'bold', color: 'var(--profit-green)' }}>R$ {stats.profit.toFixed(2)}</div>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Margem Real</span>
                    <div style={{ fontSize: '0.9rem', fontWeight: 'bold', color: stats.margin > 15 ? 'var(--profit-green)' : 'var(--warning-yellow)' }}>{stats.margin}%</div>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '10px', borderTop: '1px solid var(--border-light)', paddingTop: '10px', fontSize: '0.8rem' }}>
                  <div>
                    <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.7rem' }}>Ad Spend (Custo)</span>
                    <span style={{ fontWeight: '500' }}>R$ {stats.spend.toFixed(2)}</span>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.7rem' }}>ROAS</span>
                    <span className="text-neon-purple" style={{ fontWeight: 'bold' }}>{stats.roas.toFixed(1)}x</span>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', borderTop: '1px solid var(--border-light)', paddingTop: '10px', fontSize: '0.75rem' }}>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>Pedidos:</span>{' '}
                    <strong style={{ color: 'var(--text-primary)' }}>{stats.orders}</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>CPA Médio:</span>{' '}
                    <strong className="text-risk">R$ {stats.cpa.toFixed(2)}</strong>
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </div>

      {/* SVG Comparison Visualization Chart */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Curva Comparativa: Faturamento vs Lucro Líquido Real</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>Performance real multicanais descontando comissões e taxas de marketing.</p>
          </div>
          <div style={{ display: 'flex', gap: '16px', fontSize: '0.8rem' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '12px', height: '12px', background: 'var(--neon-cyan)', borderRadius: '2px' }}></span> Faturamento
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '12px', height: '12px', background: 'var(--neon-purple)', borderRadius: '2px' }}></span> Lucro Real
            </span>
          </div>
        </div>

        {/* Custom SVG Columns Chart */}
        <div style={{ position: 'relative', height: '180px', width: '100%', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <svg style={{ width: '100%', height: '100%', overflow: 'visible' }}>
            {/* Grid lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((ratio, idx) => (
              <line 
                key={idx} 
                x1="0" 
                y1={180 * ratio} 
                x2="100%" 
                y2={180 * ratio} 
                stroke="rgba(255, 255, 255, 0.02)" 
                strokeDasharray="4 4"
              />
            ))}

            {/* Bars Mapping */}
            {accounts.map((acc, index) => {
              const stats = accountStats[acc];
              const colWidthPercent = 100 / accounts.length;
              const colLeft = index * colWidthPercent + colWidthPercent / 6;
              
              // Heights
              const revHeight = (stats.revenue / (maxRevenue || 1)) * 120;
              const profHeight = ((stats.profit * 6) / (maxRevenue || 1)) * 120; // scaled for UI clarity

              return (
                <g key={acc}>
                  {/* Revenue Column */}
                  <rect
                    x={`${colLeft}%`}
                    y={180 - revHeight}
                    width="2.8%"
                    height={revHeight}
                    fill="var(--neon-cyan)"
                    rx="3"
                    style={{ opacity: 0.85, filter: 'drop-shadow(0 0 4px rgba(0, 242, 254, 0.25))' }}
                  />
                  {/* Profit Column */}
                  <rect
                    x={`${colLeft + 3.2}%`}
                    y={180 - profHeight}
                    width="2.8%"
                    height={profHeight}
                    fill="var(--neon-purple)"
                    rx="3"
                    style={{ opacity: 0.9, filter: 'drop-shadow(0 0 4px rgba(157, 78, 237, 0.35))' }}
                  />
                </g>
              );
            })}
          </svg>

          {/* Labels */}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
            {accounts.map((acc) => (
              <span key={acc} style={{ width: `${100 / accounts.length}%`, textAlign: 'center', fontWeight: '500' }}>
                {acc}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Simulator Section & Guardian Shield */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.8fr', gap: '24px' }}>
        
        {/* Simulator Parameters Input Panel */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Percent size={18} className="text-neon-pink" /> Parâmetros de Simulação
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '20px' }}>
            Insira os custos de confecção, taxas de comissão do canal e CPA máximo ideal.
          </p>

          {/* Category Select Presets */}
          <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
            {['Camisetas', 'Bermudas', 'Moletons'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => applyPreset(cat)}
                style={{ 
                  flexGrow: 1,
                  padding: '8px',
                  borderRadius: '8px',
                  background: selectedCategory === cat ? 'rgba(255, 0, 127, 0.08)' : 'rgba(255,255,255,0.01)',
                  border: selectedCategory === cat ? '1px solid var(--neon-pink)' : '1px solid var(--border-light)',
                  color: selectedCategory === cat ? 'var(--neon-pink)' : 'var(--text-primary)',
                  fontSize: '0.75rem',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'var(--transition-smooth)'
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Form Inputs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            
            {/* Input 1: Cost */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Custo Unitário da Peça (COGS)</label>
                <span style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>R$ {unitCost.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="5"
                max="100"
                step="0.5"
                value={unitCost}
                onChange={(e) => setUnitCost(parseFloat(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--neon-pink)' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                <span>R$ 5,00</span>
                <span>R$ 100,00</span>
              </div>
            </div>

            {/* Input 2: Commission */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Taxa de Comissão do Canal</label>
                <span style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>{commissionPercent.toFixed(1)}%</span>
              </div>
              <input
                type="range"
                min="5"
                max="30"
                step="0.5"
                value={commissionPercent}
                onChange={(e) => setCommissionPercent(parseFloat(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--neon-pink)' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                <span>5% (Min)</span>
                <span>30% (Max)</span>
              </div>
            </div>

            {/* Input 3: Target CPA */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Target CPA (Custo por Aquisição)</label>
                <span style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>R$ {targetCpa.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="2"
                max="40"
                step="0.5"
                value={targetCpa}
                onChange={(e) => setTargetCpa(parseFloat(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--neon-pink)' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                <span>R$ 2,00</span>
                <span>R$ 40,00</span>
              </div>
            </div>

            {/* Input 4: Simulated Retail Price */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 'bold' }}>Preço de Venda Simulado</label>
                <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--neon-cyan)' }}>R$ {simulatedPrice.toFixed(2)}</span>
              </div>
              <input
                type="number"
                value={simulatedPrice}
                onChange={(e) => setSimulatedPrice(parseFloat(e.target.value) || 0)}
                className="form-input"
                style={{ width: '100%', background: 'rgba(7,6,15,0.6)', border: '1px solid var(--border-light)', borderRadius: '8px', padding: '10px', fontSize: '0.9rem', color: '#fff' }}
              />
            </div>

          </div>
        </div>

        {/* Profit Guardian Simulator Results Panel */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <TrendingUp size={18} className="text-neon-cyan" /> Diagnóstico do Ponto de Equilíbrio
            </h3>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-muted)' }}>
              <span className={`glowing-dot ${viability.dotClass}`}></span>
              {viability.label}
            </span>
          </div>

          {/* Break-Even Dashboard Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            
            {/* Break-Even Price Card */}
            <div style={{ background: 'rgba(255,255,255,0.01)', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>Preço Break-Even Mínimo</span>
              <div style={{ fontSize: '1.4rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>R$ {breakEvenPrice.toFixed(2)}</div>
              <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>Preço mínimo para lucro zero.</span>
            </div>

            {/* Target ROAS Card */}
            <div style={{ background: 'rgba(255,255,255,0.01)', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>ROAS Mínimo (Break-Even)</span>
              <div style={{ fontSize: '1.4rem', fontWeight: 'bold', color: 'var(--neon-purple)' }}>{targetRoas.toFixed(2)}x</div>
              <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>ROAS ideal para não queimar caixa.</span>
            </div>

          </div>

          {/* Simulation Output Dashboard */}
          <div style={{ background: 'rgba(0, 242, 254, 0.01)', border: '1px solid rgba(0, 242, 254, 0.15)', padding: '18px', borderRadius: '12px' }}>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 'bold', textTransform: 'uppercase', color: 'var(--neon-cyan)', marginBottom: '12px' }}>
              Simulação de Venda a R$ {simulatedPrice.toFixed(2)}
            </h4>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
              
              <div>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block' }}>Comissão Canal:</span>
                <span style={{ fontSize: '0.9rem', fontWeight: 'bold', color: 'var(--text-secondary)' }}>R$ {simulatedCommission.toFixed(2)}</span>
              </div>

              <div>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block' }}>Lucro Real / Peça:</span>
                <span style={{ fontSize: '0.95rem', fontWeight: 'bold', color: simulatedProfit >= 0 ? 'var(--profit-green)' : 'var(--risk-red)' }}>
                  R$ {simulatedProfit.toFixed(2)}
                </span>
              </div>

              <div>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block' }}>Margem Real:</span>
                <span style={{ fontSize: '0.95rem', fontWeight: 'bold', color: simulatedMarginPercent >= 20 ? 'var(--profit-green)' : (simulatedMarginPercent > 0 ? 'var(--warning-yellow)' : 'var(--risk-red)') }}>
                  {simulatedMarginPercent.toFixed(1)}%
                </span>
              </div>

            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '12px', borderTop: '1px solid rgba(0, 242, 254, 0.08)', paddingTop: '10px', marginTop: '10px', fontSize: '0.8rem' }}>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>ROAS Estimado:</span>{' '}
                <strong className="text-neon-purple">{simulatedRoas.toFixed(2)}x</strong>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ color: 'var(--text-muted)' }}>COGS + CPA:</span>{' '}
                <strong style={{ color: '#fff' }}>R$ {(unitCost + targetCpa).toFixed(2)}</strong>
              </div>
            </div>
          </div>

          {/* AI Guardian Alert */}
          <div style={{ display: 'flex', gap: '12px', background: 'rgba(255,255,255,0.01)', border: '1px solid var(--border-light)', padding: '16px', borderRadius: '12px', marginTop: 'auto' }}>
            <div style={{ marginTop: '2px' }}><Zap className={simulatedProfit >= 0 ? 'text-neon-cyan' : 'text-risk'} size={18} /></div>
            <div>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                Conselho de Viabilidade AI
              </div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '4px', lineHeight: '1.4' }}>
                {viability.desc} Para a categoria <strong>{selectedCategory}</strong>, operar com margens acima de 22% garante a sustentabilidade financeira da marca de streetwear.
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
