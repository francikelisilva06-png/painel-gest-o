import React from 'react';
import { 
  TrendingUp, TrendingDown, DollarSign, Percent, AlertTriangle, 
  HelpCircle, Sparkles, PiggyBank, ArrowUpRight 
} from 'lucide-react';

export default function FinanceCenter({ 
  ordersToday, 
  profitToday, 
  roas,
  products
}) {
  const averagePrice = 59.90;
  const adSpend = 225.00; // Mock daily spend
  const estimatedRevenue = ordersToday * averagePrice;
  const netMargin = (profitToday / estimatedRevenue) * 100;
  
  // Cost breakdown
  const costOfGoods = products.reduce((acc, p) => acc + (p.cost * (p.sales / 10 || 1)), 0);

  // 30 Days mock database for charts
  const historyData = [
    { day: 'Dia 1', revenue: 958.40, profit: 128.00 },
    { day: 'Dia 5', revenue: 1018.30, profit: 136.00 },
    { day: 'Dia 10', revenue: 1078.20, profit: 144.00 },
    { day: 'Dia 15', revenue: 958.40, profit: 120.00 },
    { day: 'Dia 20', revenue: 1138.10, profit: 152.00 },
    { day: 'Dia 25', revenue: 1198.00, profit: 160.00 },
    { day: 'Hoje', revenue: estimatedRevenue, profit: profitToday }
  ];

  const maxVal = Math.max(...historyData.map(h => h.revenue));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header */}
      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '4px' }}>
          Finance Center <span className="text-neon-purple">• Lucratividade</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Foco absoluto no Lucro Líquido Real. Análise automatizada de margens e vazamento de capital.
        </p>
      </div>

      {/* Financial Metrics Row */}
      <div className="dashboard-grid">
        <div className="glass-panel kpi-card">
          <div className="kpi-title"><DollarSign size={14} className="text-neon-cyan" /> Faturamento Hoje</div>
          <div className="kpi-value">R$ {estimatedRevenue.toFixed(2)}</div>
          <div className="kpi-trend text-profit"><ArrowUpRight size={14} /> +12.4% vs média anterior</div>
        </div>

        <div className="glass-panel kpi-card">
          <div className="kpi-title"><PiggyBank size={14} className="text-neon-purple" /> Lucro Real Líquido</div>
          <div className="kpi-value">R$ {profitToday.toFixed(2)}</div>
          <div className="kpi-trend text-profit"><ArrowUpRight size={14} /> R$ 8,00 líquidos por item</div>
        </div>

        <div className="glass-panel kpi-card">
          <div className="kpi-title"><Percent size={14} className="text-neon-pink" /> Margem Líquida</div>
          <div className="kpi-value">{netMargin.toFixed(1)}%</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Foco em ROAS e redução de CAC</div>
        </div>

        <div className="glass-panel kpi-card">
          <div className="kpi-title"><DollarSign size={14} className="text-risk" /> Ad Spend (Custo de Tráfego)</div>
          <div className="kpi-value">R$ {adSpend.toFixed(2)}</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Mapeado nos canais ativos</div>
        </div>
      </div>

      {/* Main Analysis Columns */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1.2fr', gap: '24px' }}>
        
        {/* Graph Card */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Curva de Performance Financeira (Últimos 30 Dias)</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>Rastreamento das margens reais em escala</p>
          </div>

          {/* Premium Glowing SVG Bar/Line Chart */}
          <div style={{ position: 'relative', height: '260px', width: '100%', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
            <svg style={{ width: '100%', height: '100%', overflow: 'visible' }}>
              {/* Grid lines */}
              {[0, 0.25, 0.5, 0.75, 1].map((ratio, index) => (
                <line 
                  key={index} 
                  x1="0" 
                  y1={260 * ratio} 
                  x2="100%" 
                  y2={260 * ratio} 
                  stroke="rgba(255, 255, 255, 0.03)" 
                  strokeDasharray="4 4"
                />
              ))}

              {/* Faturamento Bars (Thin visual column) */}
              {historyData.map((d, i) => {
                const x = (i / (historyData.length - 1)) * 92 + 4;
                const barHeight = (d.revenue / maxVal) * 180;
                return (
                  <rect
                    key={i}
                    x={`${x}%`}
                    y={260 - barHeight}
                    width="14"
                    height={barHeight}
                    fill="rgba(0, 242, 254, 0.15)"
                    rx="3"
                  />
                );
              })}

              {/* Lucro Line */}
              <path
                d={historyData.map((d, i) => {
                  const x = (i / (historyData.length - 1)) * 92 + 5;
                  const y = 260 - ((d.profit * 6) / maxVal) * 180; // Scaled
                  return `${i === 0 ? 'M' : 'L'} ${x}%`,`${y}`;
                }).join(' ')}
                fill="none"
                stroke="var(--neon-purple)"
                strokeWidth="3"
                style={{ filter: 'drop-shadow(0 0 6px rgba(157, 78, 237, 0.4))' }}
              />

              {/* Lucro Dots */}
              {historyData.map((d, i) => {
                const x = (i / (historyData.length - 1)) * 92 + 5;
                const y = 260 - ((d.profit * 6) / maxVal) * 180;
                return (
                  <circle
                    key={i}
                    cx={`${x}%`}
                    cy={y}
                    r="4"
                    fill="var(--bg-primary)"
                    stroke="var(--neon-purple)"
                    strokeWidth="2"
                  />
                );
              })}
            </svg>

            {/* Labels */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px', color: 'var(--text-muted)', fontSize: '0.75rem' }}>
              {historyData.map((d, i) => <span key={i}>{d.day}</span>)}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-secondary)', background: 'rgba(255,255,255,0.01)', padding: '12px', borderRadius: '8px' }}>
            <span>Faturamento Acumulado: R$ {historyData.reduce((acc,h)=>acc+h.revenue, 0).toFixed(2)}</span>
            <span className="text-neon-purple" style={{ fontWeight: 'bold' }}>Lucro Acumulado: R$ {historyData.reduce((acc,h)=>acc+h.profit, 0).toFixed(2)}</span>
          </div>
        </div>

        {/* Profit Guardian & Waste Detector Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Waste Detector */}
          <div className="glass-panel" style={{ padding: '24px', borderLeft: '3px solid var(--neon-pink)' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--neon-pink)', marginBottom: '16px' }}>
              <AlertTriangle size={16} /> ProfitGuardian AI
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ padding: '12px', background: 'rgba(255, 0, 127, 0.02)', border: '1px solid rgba(255, 0, 127, 0.1)', borderRadius: '8px', fontSize: '0.8rem' }}>
                <div style={{ fontWeight: 'bold', color: 'var(--neon-pink)' }}>Vazamento de Verba Detectado</div>
                <p style={{ marginTop: '4px', color: 'var(--text-secondary)' }}>
                  A Campanha <strong>"Moletom Puff Print"</strong> na Shopee Conta 3 registrou CTR de 1.1% e CPA de R$ 22.40 (target R$ 12.50), drenando R$ 84,00 de lucro hoje.
                </p>
                <div style={{ marginTop: '8px', fontWeight: 'bold', color: 'var(--text-primary)' }}>Ação Recomendada: Pausar e reestruturar criativo.</div>
              </div>

              <div style={{ padding: '12px', background: 'rgba(16, 185, 129, 0.02)', border: '1px solid rgba(16, 185, 129, 0.1)', borderRadius: '8px', fontSize: '0.8rem' }}>
                <div style={{ fontWeight: 'bold', color: 'var(--profit-green)' }}>Detecção de Eficiência</div>
                <p style={{ marginTop: '4px', color: 'var(--text-secondary)' }}>
                  O canal <strong>Shopee Conta 2</strong> opera com ROAS de 4.2x e margem líquida de 24%. É o canal mais eficiente da operação hoje.
                </p>
                <div style={{ marginTop: '8px', fontWeight: 'bold', color: 'var(--text-primary)' }}>Ação Recomendada: Alocar R$ 50 do orçamento subutilizado da Conta 3 para esta conta.</div>
              </div>
            </div>
          </div>

          {/* Setup Financial Target */}
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '12px' }}>Fórmula de Precificação Streetwear</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Custo Médio Produto:</span>
                <span>R$ 18,00</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Impostos/Comissões Canal (19%):</span>
                <span>R$ 11,38</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>CPA Ad Alvo:</span>
                <span>R$ 12,50</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-light)', paddingTop: '8px', color: 'var(--text-primary)', fontWeight: 'bold' }}>
                <span>Preço Venda Target:</span>
                <span>R$ 59,90</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--profit-green)', fontWeight: 'bold' }}>
                <span>Lucro Líquido Alvo:</span>
                <span>R$ 18,02 / item (30.1%)</span>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
