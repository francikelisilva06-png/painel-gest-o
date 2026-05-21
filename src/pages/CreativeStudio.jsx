import React, { useState } from 'react';
import { 
  Sparkles, Sliders, Type, Image as ImageIcon, Copy, 
  RotateCw, Check, ArrowRight 
} from 'lucide-react';

export default function CreativeStudio({ products }) {
  const [selectedProduct, setSelectedProduct] = useState(products[0]?.name || 'Camiseta Streetwear Heavy Black');
  const [styleVibe, setStyleVibe] = useState('Acid Wash Retro'); // Acid Wash Retro, Cyberpunk Tokyo, Industrial Goth, Minimalist Hypebeast
  const [copiedText, setCopiedText] = useState('');
  
  // Custom Sliders
  const [urbanGrit, setUrbanGrit] = useState(70);
  const [hypeFactor, setHypeFactor] = useState(85);
  const [contrastLvl, setContrastLvl] = useState(60);

  const copywritingOptions = {
    'Acid Wash Retro': {
      slogan: 'VINTAGE CORRE • MODERN WEAR',
      headline: 'DROP LIMITADO: ESTÉTICA ANOS 90 COM CAIMENTO BOXY PREMIUM',
      body: 'Inspirada na cultura urbana do final do século, cada peça passa por uma lavagem especial que confere textura única e aspecto estonado autêntico. Modelagem de alto padrão para quem entende a essência da rua.',
      prompt: 'Retro street photography of a model wearing oversized vintage acid wash t-shirt, 90s aesthetic grunge alley, low saturation, shot on Kodak Portra 400 film, direct flash, highly detailed texture --ar 4:5'
    },
    'Cyberpunk Tokyo': {
      slogan: 'NEON SHADOWS • CYBER STREETWEAR',
      headline: 'A EVOLUÇÃO DO URBANWEAR: DESIGN E ESTRUTURA PARA A CIDADE NOTURNA',
      body: 'Corte futurista com materiais de alta densidade e gola fechada. O drop com caimento perfeito sob as luzes de neon. Detalhes refletivos e modelagem otimizada para o movimento.',
      prompt: 'Cinematic cyber streetwear style, model standing in a rainy cyberpunk Tokyo street, glowing pink and cyan neon lights reflection on wet floor, moody atmosphere, sharp focus on fabrics, raw texture --ar 4:5 --v 6.0'
    },
    'Industrial Goth': {
      slogan: 'DARK CANVAS • RAW HEAVY COTTON',
      headline: 'MONOCROMÁTICO. PESADO. EXPRESSIVO.',
      body: 'Algodão pesado de 280 GSM estruturado e bruto. Uma declaração de minimalismo industrial através do conforto absoluto e design boxy. Preto absoluto com acabamento peletizado.',
      prompt: 'Brutalism architecture background, minimalist streetwear lookbook, model in structured raw heavy heavy black cotton outfit, moody shadows, industrial concrete textures, dramatic studio lighting --ar 4:5'
    },
    'Minimalist Hypebeast': {
      slogan: 'CLEAN ARCHITECTURE • LESS IS MORE',
      headline: 'CONFORTO ESSENCIAL EM PALETA DE TONS TERROSOS',
      body: 'Bordados micro-minimalistas com caimento limpo e refinado. A peça central do seu guarda-roupa streetwear. Confeccionada com malha penteada premium 100% orgânica.',
      prompt: 'Minimalist editorial fashion photography, Scandinavian studio style, soft earth tone background, aesthetic high-end model wearing clean boxy streetwear tee, soft shadows, 35mm photograph, elegant --ar 4:5'
    }
  };

  const currentCopy = copywritingOptions[styleVibe];

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedText(type);
    setTimeout(() => {
      setCopiedText('');
    }, 2000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header */}
      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '4px' }}>
          Creative Studio <span className="text-neon-cyan">• Creative Agent</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Gere e refine copys de venda de alta conversão, slogans, ideias visuais e prompts para Midjourney.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.8fr', gap: '24px' }}>
        
        {/* Left Column: Editor & Controls */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sliders size={18} className="text-neon-cyan" /> Controles Criativos
          </h3>

          <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Produto Alvo</label>
            <select 
              value={selectedProduct} 
              onChange={(e) => setSelectedProduct(e.target.value)} 
              className="form-select"
            >
              {products.map((p, idx) => (
                <option key={idx} value={p.name}>{p.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Estilo de Vibe Visual</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              {Object.keys(copywritingOptions).map((vibe) => (
                <button 
                  key={vibe} 
                  type="button"
                  onClick={() => setStyleVibe(vibe)}
                  className="btn-secondary"
                  style={{ 
                    padding: '10px 8px', 
                    fontSize: '0.75rem',
                    textAlign: 'center',
                    border: styleVibe === vibe ? '1px solid var(--neon-cyan)' : '1px solid var(--border-light)',
                    color: styleVibe === vibe ? 'var(--neon-cyan)' : 'var(--text-primary)',
                    background: styleVibe === vibe ? 'rgba(0, 242, 254, 0.03)' : 'rgba(255,255,255,0.01)'
                  }}
                >
                  {vibe}
                </button>
              ))}
            </div>
          </div>

          {/* Micro-sliders */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', borderTop: '1px solid var(--border-light)', paddingTop: '16px' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
                <span>Textura Urbana (Grit)</span>
                <span className="text-neon-cyan">{urbanGrit}%</span>
              </div>
              <input 
                type="range" 
                min="0" max="100" 
                value={urbanGrit} 
                onChange={(e) => setUrbanGrit(e.target.value)} 
                style={{ width: '100%', accentColor: 'var(--neon-cyan)' }} 
              />
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
                <span>Hype Factor (Contraste de Cores)</span>
                <span className="text-neon-pink">{hypeFactor}%</span>
              </div>
              <input 
                type="range" 
                min="0" max="100" 
                value={hypeFactor} 
                onChange={(e) => setHypeFactor(e.target.value)} 
                style={{ width: '100%', accentColor: 'var(--neon-pink)' }} 
              />
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
                <span>Peso da Tipografia</span>
                <span className="text-neon-purple">{contrastLvl}%</span>
              </div>
              <input 
                type="range" 
                min="0" max="100" 
                value={contrastLvl} 
                onChange={(e) => setContrastLvl(e.target.value)} 
                style={{ width: '100%', accentColor: 'var(--neon-purple)' }} 
              />
            </div>
          </div>

          <div style={{ background: 'rgba(255, 255, 255, 0.02)', padding: '12px', borderRadius: '8px', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
            <strong>Nota do Creative Agent:</strong> O algoritmo de copywriting ajusta automaticamente o vocabulário base (ex: "drop", "outfit", "caimento", "boxy") para gerar identificação com o público jovem consumidor de streetwear de alto padrão.
          </div>
        </div>

        {/* Right Column: Visual Preview & Generated Copy */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Banner Graphic Preview */}
          <div 
            className="glass-panel" 
            style={{ 
              padding: '24px', 
              position: 'relative', 
              overflow: 'hidden', 
              minHeight: '220px', 
              background: 'radial-gradient(circle at 100% 0%, rgba(0, 242, 254, 0.15) 0%, rgba(14, 12, 30, 0.8) 70%)',
              border: '1px solid rgba(0, 242, 254, 0.15)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              textAlign: 'center'
            }}
          >
            {/* Background elements */}
            <div style={{ position: 'absolute', top: '10px', left: '15px', color: 'rgba(255, 255, 255, 0.03)', fontSize: '4.5rem', fontWeight: 900, fontFamily: 'var(--font-heading)', pointerEvents: 'none' }}>
              STREETWEAR
            </div>
            
            {/* Visual aesthetics overlay based on style vibe */}
            <div style={{ 
              position: 'absolute', 
              width: '180px', 
              height: '180px', 
              borderRadius: '50%', 
              background: styleVibe === 'Cyberpunk Tokyo' ? 'var(--neon-pink)' : styleVibe === 'Industrial Goth' ? '#1f1f1f' : 'var(--neon-cyan)',
              filter: `blur(80px) opacity(${hypeFactor / 100})`, 
              top: '20px', 
              right: '20px',
              pointerEvents: 'none'
            }} />

            {/* Banner Content */}
            <div style={{ zIndex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <span className="text-neon-cyan" style={{ 
                fontFamily: 'var(--font-heading)', 
                fontSize: '0.8rem', 
                fontWeight: 700, 
                letterSpacing: '0.4em',
                textShadow: '0 0 10px rgba(0, 242, 254, 0.3)'
              }}>
                {currentCopy.slogan}
              </span>
              
              <h2 style={{ 
                fontFamily: 'var(--font-heading)', 
                fontSize: '1.6rem', 
                fontWeight: 900, 
                maxWidth: '480px',
                color: '#fff',
                textTransform: 'uppercase',
                lineHeight: '1.2',
                letterSpacing: '-0.02em',
                textShadow: '0 2px 10px rgba(0,0,0,0.5)'
              }}>
                {selectedProduct.toUpperCase()}
              </h2>

              <p style={{ 
                fontSize: '0.8rem', 
                color: 'var(--text-secondary)', 
                maxWidth: '400px',
                margin: '8px auto 0' 
              }}>
                Modelagem boxy estruturada • Drop exclusivo • Algodão pesado
              </p>
            </div>

            {/* Absolute Badges */}
            <div style={{ position: 'absolute', bottom: '16px', left: '20px', fontSize: '0.65rem', border: '1px solid rgba(255,255,255,0.08)', padding: '4px 8px', borderRadius: '4px', background: 'rgba(7, 6, 15, 0.8)', color: 'var(--text-muted)' }}>
              Ajustes de Vibe: Grit {urbanGrit} | Contr. {contrastLvl}
            </div>

            <div style={{ position: 'absolute', bottom: '16px', right: '20px', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.65rem', color: 'var(--neon-pink)' }}>
              <span>DROP LIMITADO</span> <ArrowRight size={10} />
            </div>
          </div>

          {/* Copywriter Output Cards */}
          <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--neon-purple)' }}>
              <Type size={16} /> Copywriting para Anúncios (Shopee / TikTok)
            </h4>

            {/* Headline */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>1. Headline do Anúncio (Alta Conversão)</span>
                <button 
                  onClick={() => handleCopy(currentCopy.headline, 'headline')}
                  className="btn-secondary" 
                  style={{ padding: '4px 8px', fontSize: '0.7rem' }}
                >
                  {copiedText === 'headline' ? <Check size={12} className="text-profit" /> : <Copy size={12} />}
                </button>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-light)', fontSize: '0.85rem', fontWeight: 'bold' }}>
                {currentCopy.headline}
              </div>
            </div>

            {/* Description Body */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>2. Texto de Apoio / Descrição do Produto</span>
                <button 
                  onClick={() => handleCopy(currentCopy.body, 'body')}
                  className="btn-secondary" 
                  style={{ padding: '4px 8px', fontSize: '0.7rem' }}
                >
                  {copiedText === 'body' ? <Check size={12} className="text-profit" /> : <Copy size={12} />}
                </button>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-light)', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                {currentCopy.body}
              </div>
            </div>

            {/* Midjourney Photo Prompt */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <ImageIcon size={12} className="text-neon-pink" /> 3. Prompt de Imagem Otimizado (Midjourney/DALL-E)
                </span>
                <button 
                  onClick={() => handleCopy(currentCopy.prompt, 'prompt')}
                  className="btn-secondary" 
                  style={{ padding: '4px 8px', fontSize: '0.7rem' }}
                >
                  {copiedText === 'prompt' ? <Check size={12} className="text-profit" /> : <Copy size={12} />}
                </button>
              </div>
              <div style={{ background: 'rgba(157, 78, 237, 0.02)', padding: '12px', borderRadius: '8px', border: '1px dashed rgba(157, 78, 237, 0.2)', fontSize: '0.8rem', color: 'var(--text-secondary)', fontFamily: 'monospace', lineHeight: '1.4' }}>
                {currentCopy.prompt}
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
