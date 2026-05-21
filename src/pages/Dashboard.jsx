import React from 'react';
import { 
  ShoppingBag, TrendingUp, BarChart3, Target, ArrowUpRight, 
  ArrowDownRight, AlertTriangle, Lightbulb, Zap, ShieldAlert 
} from 'lucide-react';

export default function Dashboard({ 
  ordersToday, 
  profitToday, 
  roas, 
  ctr, 
  cpa, 
  conversion, 
  ticket, 
  activeChannel, 
  products,
  onNavigate 
}) {
  // Mock data for the daily chart
  const chartData = [
    { hour: '00:00', orders: 1, revenue: 59.90, profit: 8.00 },
    { hour: '04:00', orders: 2, revenue: 119.80, profit: 16.00 },
    { hour: '08:00', orders: 4, revenue: 239.60, profit: 32.00 },
    { hour: '12:00', orders: 7, revenue: 419.30, profit: 56.00 },
    { hour: '16:00', orders: 12, revenue: 718.80, profit: 96.00 },
    { hour: '20:00', orders: 15, revenue: 898.50, profit: 120.00 },
    { hour: '24:00', orders: ordersToday, revenue: ordersToday * ticket, profit: profitToday }
  ];

  const maxRevenue = Math.max(...chartData.map(d => d.revenue));
  
  // High Performing and Alert products
  const champions = products.filter(p => p.roas >= 3.8);
  const alerts = products.filter(p => p.stock < 15 || p.roas < 2.5);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Welcome / Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '4px' }}>
            Controle Operacional <span className="text-neon-cyan">PartnerAI</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Segmento: Streetwear • Canal Ativo: {activeChannel === 'all' ? 'Todos os Canais' : activeChannel}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={() => onNavigate('partner')} className="btn-premium">
            <Zap size={16} /> Perguntar ao Sócio
          </button>
        </div>
      </div>

      {/* Grid of 11 KPIs */}
      <div className="dashboard-grid">
        {/* Row 1: Key Financials */}
        <div className="glass-panel kpi-card">
          <div className="kpi-title"><ShoppingBag size={14} className="text-neon-cyan" /> Pedidos Hoje</div>
          <div className="kpi-value">{ordersToday}</div>
          <div className="kpi-trend text-profit"><ArrowUpRight size={14} /> +12% vs ontem</div>
        </div>

        <div className="glass-panel kpi-card">
          <div className="kpi-title"><TrendingUp size={14} className="text-neon-purple" /> Lucro Hoje</div>
          <div className="kpi-value">R$ {profitToday.toFixed(2)}</div>
          <div className="kpi-trend text-profit"><ArrowUpRight size={14} /> +18.4% vs ontem</div>
        </div>

        <div className="glass-panel kpi-card">
          <div className="kpi-title"><BarChart3 size={14} className="text-neon-pink" /> ROAS Médio</div>
          <div className="kpi-value">{roas.toFixed(1)}x</div>
          <div className="kpi-trend text-profit"><ArrowUpRight size={14} /> +0.2x target</div>
        </div>

        <div className="glass-panel kpi-card">
          <div className="kpi-title"><Target size={14} className="text-neon-cyan" /> CTR Geral</div>
          <div className="kpi-value">{ctr.toFixed(2)}%</div>
          <div className="kpi-trend text-profit"><ArrowUpRight size={14} /> +0.4% este mês</div>
        </div>

        <div className="glass-panel kpi-card">
          <div className="kpi-title"><ShieldAlert size={14} className="text-risk" /> CPA Médio</div>
          <div className="kpi-value">R$ {cpa.toFixed(2)}</div>
          <div className="kpi-trend text-risk"><ArrowDownRight size={14} /> -R$ 1.20 vs target</div>
        </div>

        <div className="glass-panel kpi-card">
          <div className="kpi-title"><Target size={14} className="text-neon-purple" /> Conversão</div>
          <div className="kpi-value">{conversion.toFixed(2)}%</div>
          <div className="kpi-trend text-profit"><ArrowUpRight size={14} /> +0.1% vs ontem</div>
        </div>

        <div className="glass-panel kpi-card">
          <div className="kpi-title"><ShoppingBag size={14} className="text-neon-pink" /> Ticket Médio</div>
          <div className="kpi-value">R$ {ticket.toFixed(2)}</div>
          <div className="kpi-trend text-muted">Estável no streetwear</div>
        </div>
      </div>

      {/* Main Graph Panel */}
      <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Projeção de Faturamento e Lucro Diário</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>Mapeamento de vendas nas últimas 24 horas</p>
          </div>
          <div style={{ display: 'flex', gap: '16px', fontSize: '0.85rem' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '10px', height: '10px', background: 'var(--neon-cyan)', borderRadius: '2px' }}></span> Faturamento
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '10px', height: '10px', background: 'var(--neon-purple)', borderRadius: '2px' }}></span> Lucro Líquido
            </span>
          </div>
        </div>

        {/* Premium SVG Line Chart */}
        <div style={{ position: 'relative', height: '240px', width: '100%', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <svg style={{ width: '100%', height: '100%', overflow: 'visible' }}>
            <defs>
              <linearGradient id="cyan-glow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--neon-cyan)" stopOpacity="0.3"/>
                <stop offset="100%" stopColor="var(--neon-cyan)" stopOpacity="0"/>
              </linearGradient>
              <linearGradient id="purple-glow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--neon-purple)" stopOpacity="0.3"/>
                <stop offset="100%" stopColor="var(--neon-purple)" stopOpacity="0"/>
              </linearGradient>
            </defs>
            
            {/* Grid lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((ratio, index) => (
              <line 
                key={index} 
                x1="0" 
                y1={240 * ratio} 
                x2="100%" 
                y2={240 * ratio} 
                stroke="rgba(255, 255, 255, 0.03)" 
                strokeDasharray="4 4"
              />
            ))}

            {/* Faturamento Line and Gradient */}
            <path
              d={`M 0,240 
                ${chartData.map((d, i) => {
                  const x = (i / (chartData.length - 1)) * 100;
                  const y = 240 - (d.revenue / maxRevenue) * 200;
                  return `L ${x}%,${y}`;
                }).join(' ')} 
                L 100%,240 Z`}
              fill="url(#cyan-glow)"
            />
            <path
              d={chartData.map((d, i) => {
                const x = (i / (chartData.length - 1)) * 100;
                const y = 240 - (d.revenue / maxRevenue) * 200;
                return `${i === 0 ? 'M' : 'L'} ${x}%,${y}`;
              }).join(' ')}
              fill="none"
              stroke="var(--neon-cyan)"
              strokeWidth="3"
              style={{ filter: 'drop-shadow(0 0 4px var(--neon-cyan-glow))' }}
            />

            {/* Lucro Line and Gradient */}
            <path
              d={`M 0,240 
                ${chartData.map((d, i) => {
                  const x = (i / (chartData.length - 1)) * 100;
                  const y = 240 - ((d.profit * 6) / maxRevenue) * 200; // Scaled for visibility
                  return `L ${x}%,${y}`;
                }).join(' ')} 
                L 100%,240 Z`}
              fill="url(#purple-glow)"
            />
            <path
              d={chartData.map((d, i) => {
                const x = (i / (chartData.length - 1)) * 100;
                const y = 240 - ((d.profit * 6) / maxRevenue) * 200;
                return `${i === 0 ? 'M' : 'L'} ${x}%,${y}`;
              }).join(' ')}
              fill="none"
              stroke="var(--neon-purple)"
              strokeWidth="2"
              style={{ filter: 'drop-shadow(0 0 4px var(--neon-purple-glow))' }}
            />
          </svg>
          
          {/* Chart timeline labels */}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px', color: 'var(--text-muted)', fontSize: '0.75rem' }}>
            {chartData.map((d, i) => <span key={i}>{d.hour}</span>)}
          </div>
        </div>
      </div>

      {/* Double Column: Champions and Alerts / Strategic Highlights */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {/* Left Column: Products Summary */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Champions */}
          <div className="glass-panel" style={{ padding: '20px' }}>
            <h4 style={{ fontSize: '0.95rem', color: 'var(--neon-cyan)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <TrendingUp size={16} /> Produtos Campeões (ROAS &gt; 3.8x)
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {champions.slice(0, 3).map((p, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', background: 'rgba(255,255,255,0.01)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.02)' }}>
                  <div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{p.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Vendas: {p.sales} un • Canal: {p.channel}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div className="text-profit" style={{ fontSize: '0.9rem', fontWeight: 700 }}>ROAS {p.roas.toFixed(1)}x</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>CPA R$ {p.cpa.toFixed(2)}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Alerts */}
          <div className="glass-panel" style={{ padding: '20px' }}>
            <h4 style={{ fontSize: '0.95rem', color: 'var(--risk-red)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <AlertTriangle size={16} /> Alertas Críticos (Estoque ou ROAS Baixo)
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {alerts.slice(0, 3).map((p, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', background: 'rgba(255,255,255,0.01)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.02)' }}>
                  <div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{p.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      {p.stock < 15 ? `Estoque Crítico: ${p.stock} un` : `ROAS Insuficiente: ${p.roas.toFixed(1)}x`}
                    </div>
                  </div>
                  <button onClick={() => onNavigate(p.stock < 15 ? 'stock' : 'ads')} className="btn-secondary" style={{ padding: '4px 8px', fontSize: '0.75rem', height: 'fit-content' }}>
                    Resolver
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Strategic AI Partner Highlights */}
        <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h4 style={{ fontSize: '1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Lightbulb size={18} className="text-neon-cyan" /> Diagnóstico do Sócio Operacional AI
          </h4>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', gap: '12px', background: 'rgba(0, 242, 254, 0.02)', padding: '16px', borderRadius: '12px', borderLeft: '3px solid var(--neon-cyan)' }}>
              <div style={{ marginTop: '2px' }}><Zap className="text-neon-cyan" size={16} /></div>
              <div>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', color: 'var(--neon-cyan)' }}>Maior Oportunidade</div>
                <p style={{ fontSize: '0.85rem', marginTop: '4px', color: 'var(--text-primary)' }}>
                  Aumentar orçamento da campanha <strong>"Moletom Oversized Acid"</strong> na Shopee Conta 2 em 15%. ROAS atual está em <strong>4.8x</strong> (acima do target de 3.5x).
                </p>
                <div style={{ marginTop: '8px', fontSize: '0.75rem', display: 'flex', gap: '12px', color: 'var(--text-secondary)' }}>
                  <span>Impacto: +R$ 380,00 lucro/semana</span>
                  <span>Risco: Baixo</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', background: 'rgba(239, 68, 68, 0.02)', padding: '16px', borderRadius: '12px', borderLeft: '3px solid var(--risk-red)' }}>
              <div style={{ marginTop: '2px' }}><AlertTriangle className="text-risk" size={16} /></div>
              <div>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', color: 'var(--risk-red)' }}>Maior Risco</div>
                <p style={{ fontSize: '0.85rem', marginTop: '4px', color: 'var(--text-primary)' }}>
                  A <strong>"Camiseta Streetwear Heavy Black"</strong> tem apenas 12 unidades em estoque na Shopee Conta 1. Com a taxa de venda atual, o estoque zera em <strong>3 dias</strong>.
                </p>
                <div style={{ marginTop: '8px', fontSize: '0.75rem', display: 'flex', gap: '12px', color: 'var(--text-secondary)' }}>
                  <span>Perda Estimada: -R$ 480,00 lucro</span>
                  <span>Ação: Acionar fornecedor imediatamente</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', background: 'rgba(157, 78, 237, 0.02)', padding: '16px', borderRadius: '12px', borderLeft: '3px solid var(--neon-purple)' }}>
              <div style={{ marginTop: '2px' }}><BarChart3 className="text-neon-purple" size={16} /></div>
              <div>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', color: 'var(--neon-purple)' }}>Meta Operacional Atual</div>
                <p style={{ fontSize: '0.85rem', marginTop: '4px', color: 'var(--text-primary)' }}>
                  Atualmente operando em <strong>{ordersToday} pedidos/dia</strong>. Foco na <strong>Fase 1 (30-40 pedidos/dia)</strong>. Aprove as recomendações de orçamento no Mission Control para acelerar o crescimento.
                </p>
              </div>
            </div>
          </div>
          
          <button onClick={() => onNavigate('mission')} className="btn-secondary" style={{ marginTop: 'auto', width: '100%' }}>
            Acessar Mission Control
          </button>
        </div>
      </div>
    </div>
  );
}
