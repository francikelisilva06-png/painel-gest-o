import React, { useState } from 'react';
import { 
  Plus, Search, Edit, Eye, Sparkles, ShoppingBag, 
  Layers, ArrowUpRight, DollarSign, Send, CheckCircle2 
} from 'lucide-react';

export default function ProductManager({ 
  products, 
  onCreateProductRequest,
  activeChannel 
}) {
  const [showForm, setShowForm] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  
  // Form State
  const [prodName, setProdName] = useState('');
  const [prodCategory, setProdCategory] = useState('Camisetas');
  const [prodCost, setProdCost] = useState('18.00');
  const [prodPrice, setProdPrice] = useState('59.90');
  const [prodStock, setProdStock] = useState('50');
  const [prodChannel, setProdChannel] = useState('Shopee Conta 1');

  // Creative Agent suggestion output
  const [aiSuggestions, setAiSuggestions] = useState(null);
  const [generatingAi, setGeneratingAi] = useState(false);

  const triggerCreativeAgent = () => {
    if (!prodName) return;
    setGeneratingAi(true);
    setTimeout(() => {
      setAiSuggestions({
        seoTitle: `${prodName} Oversized Streetwear - Algodão Pesado Heavy Cotton`,
        description: `Eleve seu outfit com a ${prodName}. Desenvolvida com modelagem boxy/oversized autêntica de 260 GSM, garantindo caimento estruturado e pesado ideal para o streetwear. Costura dupla reforçada, gola canelada de 3cm e pré-encolhida de fábrica.`,
        tags: 'streetwear, oversized, streetwearbr, heavycotton, premium, outfit, streetwearstyle'
      });
      setGeneratingAi(false);
    }, 1200);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!prodName) return;

    // Use AI suggestion if available, otherwise generic
    const finalTitle = aiSuggestions ? aiSuggestions.seoTitle : prodName;
    const finalDescription = aiSuggestions ? aiSuggestions.description : 'Streetwear premium';

    onCreateProductRequest({
      name: finalTitle,
      category: prodCategory,
      cost: parseFloat(prodCost),
      price: parseFloat(prodPrice),
      stock: parseInt(prodStock),
      channel: prodChannel,
      description: finalDescription
    });

    setSuccessMsg(`Cadastro da "${prodName}" enviado com sucesso! Aguarda aprovação do proprietário no Mission Control.`);
    
    // Reset Form
    setProdName('');
    setAiSuggestions(null);
    setShowForm(false);
    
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
            Product Manager <span className="text-neon-pink">• Catálogo</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Gerencie o catálogo de streetwear, custos e envie novos produtos para sincronização multicanal.
          </p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="btn-premium">
          <Plus size={16} /> Cadastrar Produto
        </button>
      </div>

      {/* Success Notification */}
      {successMsg && (
        <div style={{ background: 'rgba(16, 185, 129, 0.05)', border: '1px solid var(--profit-green)', color: 'var(--text-primary)', padding: '16px', borderRadius: '12px', display: 'flex', gap: '12px', alignItems: 'center' }}>
          <CheckCircle2 className="text-profit" size={20} />
          <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{successMsg}</span>
        </div>
      )}

      {/* Product Creator Form */}
      {showForm && (
        <div className="glass-panel" style={{ padding: '24px', border: '1px solid var(--border-active)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={18} className="text-neon-pink" /> Smart Catalog • Criador com Suporte IA
            </h3>
            <span className="command-badge" style={{ borderColor: 'var(--neon-pink)', color: 'var(--neon-pink)' }}>Creative Agent</span>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            
            {/* Standard Form Inputs */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Nome Conceitual do Produto</label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input 
                    type="text" 
                    value={prodName} 
                    onChange={(e) => setProdName(e.target.value)} 
                    placeholder="ex: Camiseta Acid Wash Purple Haze" 
                    className="form-input" 
                    required
                  />
                  <button 
                    type="button" 
                    onClick={triggerCreativeAgent}
                    className="btn-secondary" 
                    style={{ padding: '8px 12px', flexShrink: 0 }}
                  >
                    Otimizar SEO
                  </button>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Categoria</label>
                  <select value={prodCategory} onChange={(e) => setProdCategory(e.target.value)} className="form-select">
                    <option value="Camisetas">Camisetas</option>
                    <option value="Bermudas">Bermudas</option>
                    <option value="Moletons">Moletons</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Canal de Lançamento</label>
                  <select value={prodChannel} onChange={(e) => setProdChannel(e.target.value)} className="form-select">
                    <option value="Shopee Conta 1">Shopee Conta 1</option>
                    <option value="Shopee Conta 2">Shopee Conta 2</option>
                    <option value="Shopee Conta 3">Shopee Conta 3</option>
                    <option value="TikTok Shop">TikTok Shop</option>
                    <option value="D2C Marca Própria">D2C Marca Própria</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Custo de Fábrica (R$)</label>
                  <input 
                    type="number" 
                    value={prodCost} 
                    onChange={(e) => setProdCost(e.target.value)} 
                    className="form-input" 
                    step="0.5"
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Preço de Venda (R$)</label>
                  <input 
                    type="number" 
                    value={prodPrice} 
                    onChange={(e) => setProdPrice(e.target.value)} 
                    className="form-input" 
                    step="0.5"
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Grade / Estoque Inicial</label>
                  <input 
                    type="number" 
                    value={prodStock} 
                    onChange={(e) => setProdStock(e.target.value)} 
                    className="form-input"
                  />
                </div>
              </div>
            </div>

            {/* AI Streetwear Optimization Output */}
            <div style={{ background: 'rgba(7, 6, 15, 0.4)', border: '1px solid var(--border-light)', borderRadius: '12px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--neon-pink)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Sparkles size={14} /> Sugestões Otimizadas Streetwear (Creative Agent)
              </div>

              {generatingAi ? (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexGrow: 1, gap: '8px' }}>
                  <div className="typing-indicator"><span></span><span></span><span></span></div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Escaneando tendências de streetwear e gerando SEO Copy...</span>
                </div>
              ) : aiSuggestions ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.8rem' }}>
                  <div>
                    <strong>Título Shopee/TikTok otimizado:</strong>
                    <div style={{ background: 'rgba(255,255,255,0.02)', padding: '8px', borderRadius: '6px', border: '1px solid var(--border-light)', marginTop: '4px' }}>
                      {aiSuggestions.seoTitle}
                    </div>
                  </div>
                  <div>
                    <strong>Descrição Streetwear (Copywriter Agent):</strong>
                    <div style={{ background: 'rgba(255,255,255,0.02)', padding: '8px', borderRadius: '6px', border: '1px solid var(--border-light)', marginTop: '4px', maxHeight: '80px', overflowY: 'auto', fontSize: '0.75rem', lineHeight: '1.4' }}>
                      {aiSuggestions.description}
                    </div>
                  </div>
                  <div>
                    <strong>Hashtags de Alta Conversão:</strong>
                    <div className="text-neon-cyan" style={{ fontSize: '0.75rem', marginTop: '2px' }}>
                      {aiSuggestions.tags}
                    </div>
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexGrow: 1, textAlign: 'center', color: 'var(--text-muted)' }}>
                  <ShoppingBag size={32} style={{ marginBottom: '8px' }} />
                  <p style={{ fontSize: '0.8rem' }}>Preencha o nome do produto e clique em "Otimizar SEO" para rodar o Creative Agent.</p>
                </div>
              )}

              <div style={{ marginTop: 'auto', display: 'flex', gap: '10px' }}>
                <button type="button" onClick={() => setShowForm(false)} className="btn-secondary" style={{ width: '40%', padding: '8px' }}>
                  Cancelar
                </button>
                <button type="submit" className="btn-premium" style={{ width: '60%', padding: '8px' }}>
                  <Send size={14} /> Enviar para Aprovações
                </button>
              </div>
            </div>

          </form>
        </div>
      )}

      {/* Catalog Table */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '16px' }}>
          Inventário do Catálogo Geral ({products.length} Produtos)
        </h3>

        <table className="premium-table">
          <thead>
            <tr>
              <th>Nome do Produto</th>
              <th>Categoria</th>
              <th>Estoque Ativo</th>
              <th>Custo de Fábrica</th>
              <th>Preço de Venda</th>
              <th>Margem Bruta</th>
              <th>Vendas Totais</th>
              <th>Canal de Venda</th>
              <th>Status Operacional</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p, idx) => {
              const profitMargin = ((p.price - p.cost) / p.price) * 100;
              return (
                <tr key={idx}>
                  <td style={{ fontWeight: 600 }}>{p.name}</td>
                  <td>{p.category}</td>
                  <td>
                    <span style={{ 
                      color: p.stock < 15 ? 'var(--risk-red)' : 'var(--text-primary)',
                      fontWeight: p.stock < 15 ? 'bold' : 'normal'
                    }}>
                      {p.stock} un
                    </span>
                  </td>
                  <td>R$ {p.cost.toFixed(2)}</td>
                  <td>R$ {p.price.toFixed(2)}</td>
                  <td className="text-profit" style={{ fontWeight: 'bold' }}>{profitMargin.toFixed(0)}%</td>
                  <td>{p.sales} un</td>
                  <td>{p.channel}</td>
                  <td>
                    <span style={{ 
                      background: p.stock < 15 ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)', 
                      color: p.stock < 15 ? 'var(--risk-red)' : 'var(--profit-green)',
                      padding: '4px 8px',
                      borderRadius: '6px',
                      fontSize: '0.75rem',
                      fontWeight: 600
                    }}>
                      {p.stock < 15 ? 'Reabastecer IA' : 'Ativo'}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

    </div>
  );
}
