import React, { useState } from 'react';
import { 
  Zap, ShoppingBag, TrendingUp, BarChart3, AlertTriangle, 
  Terminal, Globe, ShieldAlert, Sparkles, Play 
} from 'lucide-react';
import { useStore } from '../store';

export default function LiveMode() {
  const { 
    ordersToday, 
    profitToday, 
    revenueToday,
    roas, 
    ctr, 
    cpa, 
    conversion, 
    liveTicker, 
    pushLiveOrder 
  } = useStore();

  const cities = ['São Paulo - SP', 'Rio de Janeiro - RJ', 'Belo Horizonte - MG', 'Curitiba - PR', 'Porto Alegre - RS', 'Brasília - DF', 'Salvador - BA', 'Fortaleza - CE', 'Recife - PE'];
  const productsList = ['Camiseta Streetwear Heavy Black', 'Bermuda Cargo Heavy Cotton', 'Moletom Oversized Acid Wash', 'Camiseta Acid Wash Purple Haze'];
  const channels = ['Shopee Conta 1', 'Shopee Conta 2', 'TikTok Shop'];

  const triggerSimulatedOrder = () => {
    const randomCity = cities[Math.floor(Math.random() * cities.length)];
    const randomProduct = productsList[Math.floor(Math.random() * productsList.length)];
    const randomPrice = randomProduct.includes('Bermuda') ? 79.90 : randomProduct.includes('Moletom') ? 129.90 : 59.90;
    const randomChannel = channels[Math.floor(Math.random() * channels.length)];

    pushLiveOrder({
      product: randomProduct,
      price: randomPrice,
      channel: randomChannel,
      city: randomCity
    });
  };

  return (
    <div className="live-hud" style={{ display: 'flex', flexDirection: 'column', gap: '24px', background: '#020205', borderRadius: '16px', padding: '24px', border: '1px solid rgba(0, 242, 254, 0.15)' }}>
      
      {/* HUD Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(0, 242, 254, 0.15)', paddingBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '12px', height: '12px', background: 'var(--neon-pink)', borderRadius: '50%', boxShadow: '0 0 10px var(--neon-pink)', animation: 'pulse 1.5s infinite' }}></div>
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 900, fontFamily: 'var(--font-heading)', color: '#fff', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              LIVE MONITORING <span className="text-neon-pink">MODE</span>
            </h1>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Telemetry Feed • Real-Time Operations</span>
          </div>
        </div>

        <button onClick={triggerSimulatedOrder} className="btn-premium" style={{ background: 'linear-gradient(135deg, var(--neon-pink) 0%, var(--neon-purple) 100%)', boxShadow: '0 0 20px rgba(255, 0, 127, 0.3)', gap: '6px', padding: '8px 16px', fontSize: '0.8rem' }}>
          <Play size={14} /> Disparar Venda Simulada
        </button>
      </div>

      {/* Marquee Ticker */}
      <div className="marquee-container">
        <div className="marquee-content">
          +++ OPERATIONS AGENT: ESTOQUE BAIXO DE CAMISETA STREETWEAR HEAVY BLACK NA CONTA 1 +++ INVENTORY FORECAST: RUNWAY DO MOLETOM ACID WASH ESTÁ EM 8 DIAS +++ ADS AGENT: ROAS DA BERMUDA CARGO ALCANÇOU 4.8X +++ PROFIT GUARDIAN: DETECTADA EFICIÊNCIA DE 31% DE MARGEM LÍQUIDA +++
        </div>
      </div>

      {/* Big Live Gauges */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
        
        <div className="live-card" style={{ borderLeft: '4px solid var(--neon-pink)' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Pedidos Hoje</div>
          <div style={{ fontSize: '2.5rem', fontWeight: 900, color: '#fff', margin: '4px 0', fontFamily: 'var(--font-heading)' }}>{ordersToday}</div>
          <div style={{ fontSize: '0.7rem', color: 'var(--neon-pink)', fontWeight: 'bold' }}>TENDÊNCIA: ALTA</div>
        </div>

        <div className="live-card" style={{ borderLeft: '4px solid var(--neon-cyan)' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Faturamento Real</div>
          <div style={{ fontSize: '2.5rem', fontWeight: 900, color: '#fff', margin: '4px 0', fontFamily: 'var(--font-heading)' }}>R$ {revenueToday.toFixed(2)}</div>
          <div style={{ fontSize: '0.7rem', color: 'var(--neon-cyan)', fontWeight: 'bold' }}>TICKET MÉDIO: R$ 59,90</div>
        </div>

        <div className="live-card" style={{ borderLeft: '4px solid var(--neon-purple)' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Lucro Líquido Real</div>
          <div style={{ fontSize: '2.5rem', fontWeight: 900, color: '#fff', margin: '4px 0', fontFamily: 'var(--font-heading)' }}>R$ {profitToday.toFixed(2)}</div>
          <div style={{ fontSize: '0.7rem', color: 'var(--neon-purple)', fontWeight: 'bold' }}>MARGEM: {((profitToday / (revenueToday || 1)) * 100).toFixed(1)}%</div>
        </div>

        <div className="live-card" style={{ borderLeft: '4px solid var(--profit-green)' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>ROAS Consolidado</div>
          <div style={{ fontSize: '2.5rem', fontWeight: 900, color: '#fff', margin: '4px 0', fontFamily: 'var(--font-heading)' }}>{roas.toFixed(1)}x</div>
          <div style={{ fontSize: '0.7rem', color: 'var(--profit-green)', fontWeight: 'bold' }}>META ALVO: 3.5X</div>
        </div>

      </div>

      {/* Main HUD layout: Live orders ticker (Left) & AI diagnostic logs (Right) */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1.2fr', gap: '24px', minHeight: '360px' }}>
        
        {/* Ticker order blocks */}
        <div className="live-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontSize: '0.95rem', fontWeight: 900, color: '#fff', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '10px' }}>
            <ShoppingBag size={16} className="text-neon-pink" /> LIVE ORDER STREAM (LOGS)
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', overflowY: 'auto', maxHeight: '360px' }}>
            {liveTicker.map((o) => (
              <div 
                key={o.id} 
                className="live-ticker-item" 
                style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center', 
                  padding: '12px 16px', 
                  background: 'rgba(255,255,255,0.01)', 
                  border: '1px solid rgba(0,242,254,0.05)', 
                  borderRadius: '8px'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#fff' }}>{o.product}</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                    Cidade: {o.city} • Canal: {o.channel} • [{o.timestamp}]
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="text-neon-cyan" style={{ fontSize: '1rem', fontWeight: 'bold' }}>R$ {o.price.toFixed(2)}</div>
                  <span className="text-profit" style={{ fontSize: '0.65rem', fontWeight: 'bold' }}>SINC. COMPLETO</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI diagnostic status */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Operations Telemetry */}
          <div className="live-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h3 style={{ fontSize: '0.95rem', fontWeight: 900, color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Terminal size={16} className="text-neon-cyan" /> TELEMETRY TELEMETRIA
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.75rem', fontFamily: 'monospace', color: 'var(--text-secondary)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Sync API Status:</span>
                <span className="text-profit" style={{ fontWeight: 'bold' }}>HEALTHY (100%)</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Active Channels:</span>
                <span>4 Accounts Connected</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Conversion Rate:</span>
                <span>{conversion.toFixed(2)}%</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Average CPA:</span>
                <span className="text-risk">R$ {cpa.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* AI Partner Action Suggestions */}
          <div className="live-card" style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h3 style={{ fontSize: '0.95rem', fontWeight: 900, color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={16} className="text-neon-purple" /> LIVE ACTIONS DECISÕES
            </h3>

            <div style={{ display: 'flex', gap: '10px', background: 'rgba(157, 78, 237, 0.03)', padding: '12px', borderLeft: '3px solid var(--neon-purple)', borderRadius: '8px', fontSize: '0.75rem' }}>
              <div>
                <strong className="text-neon-purple" style={{ textTransform: 'uppercase' }}>Ads Agent:</strong>
                <p style={{ marginTop: '2px', color: 'var(--text-primary)' }}>
                  A Bermuda Cargo Heavy atingiu ROAS de 4.8x. Recomendamos aumento de lance de 15% na Conta 2.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px', background: 'rgba(239, 68, 68, 0.03)', padding: '12px', borderLeft: '3px solid var(--risk-red)', borderRadius: '8px', fontSize: '0.75rem' }}>
              <div>
                <strong className="text-risk" style={{ textTransform: 'uppercase' }}>InventoryForecastAI:</strong>
                <p style={{ marginTop: '2px', color: 'var(--text-primary)' }}>
                  Gargalo de estoque na Camiseta Heavy Black (runway de apenas 3 dias restante).
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
