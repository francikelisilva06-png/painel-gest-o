import React from 'react';
import { 
  TrendingUp, Compass, Award, Tag, Sparkles, Plus, 
  ExternalLink, BarChart3, MessageSquare 
} from 'lucide-react';

export default function TrendRadar({ onNavigate }) {
  
  const viralHashtags = [
    { tag: '#streetwearbr', views: '24.5M', growth: '+42%', channel: 'TikTok' },
    { tag: '#acidwash', views: '18.2M', growth: '+28%', channel: 'Instagram' },
    { tag: '#heavycotton', views: '8.4M', growth: '+64%', channel: 'TikTok' },
    { tag: '#outfitinspo', views: '112.0M', growth: '+15%', channel: 'Pinterest' },
    { tag: '#boxyfit', views: '12.8M', growth: '+51%', channel: 'TikTok' }
  ];

  const trendRecommendations = [
    {
      id: 1,
      title: 'Moletom Marrom / Off-Black',
      reason: 'Estética "Chocolate/Brown" cresceu 45% nas buscas mundiais nas últimas 2 semanas, impulsionada por drops gringos.',
      opportunity: 'Moletom Marrom Puff Print',
      roiScore: '9.2/10',
      difficulty: 'Média (Lead time fornecedor 15 dias)'
    },
    {
      id: 2,
      title: 'Bermuda Jorts Denim Light Blue',
      reason: 'A febre das bermudas jeans oversized ("Jorts") está explodindo na cena streetwear brasileira para o clima atual.',
      opportunity: 'Bermuda Jorts Heavy Jeans Wash',
      roiScore: '8.8/10',
      difficulty: 'Baixa (Fornecedor Sul entrega em 10 dias)'
    },
    {
      id: 3,
      title: 'Estampa Puff Print Relevo',
      reason: 'Técnica de estamparia em alto relevo ("Puff") continua gerando mais engajamento e valor percebido no Instagram.',
      opportunity: 'Camiseta Puff Print "Never Sleep"',
      roiScore: '9.5/10',
      difficulty: 'Baixa (Fácil adaptação na estamparia atual)'
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header */}
      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '4px' }}>
          Trend Radar <span className="text-neon-pink">• Trend Agent</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Escaneamento de redes sociais, buscas globais e dados de concorrentes focado no nicho Streetwear.
        </p>
      </div>

      {/* Columns */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.8fr', gap: '24px' }}>
        
        {/* Left: Social Media Hasthags Scraper */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Compass size={18} className="text-neon-cyan" /> Hashtags Virais de Streetwear
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
            Atualizado há 15 minutos via Trend Agent AI Scraper.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {viralHashtags.map((h, idx) => (
              <div 
                key={idx} 
                style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center', 
                  padding: '12px', 
                  background: 'rgba(255,255,255,0.01)', 
                  border: '1px solid var(--border-light)', 
                  borderRadius: '8px'
                }}
              >
                <div>
                  <div className="text-neon-cyan" style={{ fontSize: '0.85rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Tag size={12} /> {h.tag}
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Canal: {h.channel} • Visualizações: {h.views}</span>
                </div>
                <div className="text-profit" style={{ fontSize: '0.85rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '2px' }}>
                  <TrendingUp size={12} /> {h.growth}
                </div>
              </div>
            ))}
          </div>

          <div style={{ background: 'rgba(255, 0, 127, 0.02)', padding: '12px', borderRadius: '8px', border: '1px dashed rgba(255, 0, 127, 0.2)', fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', gap: '8px' }}>
            <Sparkles size={14} className="text-neon-pink" style={{ flexShrink: 0 }} />
            <span><strong>Dica do Sócio:</strong> Adicionar #boxyfit e #heavycotton nos criativos da Shopee melhorou o CTR orgânico em 18%.</span>
          </div>
        </div>

        {/* Right: Operational Opportunities */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={18} className="text-neon-pink" /> Sugestões de Catálogo do Trend Agent
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
            Oportunidades de produtos identificadas com base em lacunas de oferta nos marketplaces Shopee e TikTok Shop.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {trendRecommendations.map((trend) => (
              <div 
                key={trend.id} 
                className="glass-panel" 
                style={{ 
                  padding: '16px', 
                  background: 'rgba(255,255,255,0.01)', 
                  border: '1px solid rgba(255,255,255,0.03)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>{trend.title}</h4>
                  <span className="command-badge" style={{ borderColor: 'var(--neon-pink)', color: 'var(--neon-pink)' }}>Pontuação ROI: {trend.roiScore}</span>
                </div>
                
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                  {trend.reason}
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '12px', background: 'rgba(7,6,15,0.5)', padding: '10px', borderRadius: '8px', border: '1px solid var(--border-light)', fontSize: '0.75rem' }}>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>Oportunidade de SKU:</span>
                    <div style={{ fontWeight: 'bold', color: 'var(--neon-cyan)', marginTop: '2px' }}>{trend.opportunity}</div>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>Dificuldade de Drop:</span>
                    <div style={{ fontWeight: 'bold', color: 'var(--text-primary)', marginTop: '2px' }}>{trend.difficulty}</div>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '4px' }}>
                  <button 
                    onClick={() => onNavigate('product')}
                    className="btn-premium" 
                    style={{ padding: '6px 12px', fontSize: '0.75rem', gap: '4px' }}
                  >
                    <Plus size={12} /> Desenvolver Produto
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
