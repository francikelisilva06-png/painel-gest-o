import React, { useState } from 'react';
import { 
  Package, Calendar, Truck, AlertTriangle, ArrowRight, 
  RotateCw, PlusCircle, CheckCircle2 
} from 'lucide-react';

export default function StockCenter({ products, onRestockStock }) {
  const [successMsg, setSuccessMsg] = useState('');
  const [restockProduct, setRestockProduct] = useState(products[0]?.name || '');
  const [restockQty, setRestockQty] = useState('100');

  // Supplier profiles
  const suppliers = {
    'Camisetas': { name: 'TeceFio Tecidos Premium', leadTime: '8 dias', unitCost: 'R$ 15,50' },
    'Bermudas': { name: 'Facção Street Wear Sul', leadTime: '12 dias', unitCost: 'R$ 22,00' },
    'Moletons': { name: 'Tricotagem Heavy Oversized', leadTime: '15 dias', unitCost: 'R$ 38,00' }
  };

  const handleRestock = (e) => {
    e.preventDefault();
    if (!restockProduct) return;
    
    onRestockStock(restockProduct, parseInt(restockQty));
    setSuccessMsg(`Pedido de reabastecimento de ${restockQty} unidades da "${restockProduct.split(' ')[0]}" enviado ao fornecedor!`);
    
    setTimeout(() => {
      setSuccessMsg('');
    }, 5000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header */}
      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '4px' }}>
          Stock Center <span className="text-neon-cyan">• Estoque Inteligente</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Módulo de previsibilidade de cadeia produtiva gerido pelo InventoryForecastAI.
        </p>
      </div>

      {/* Success Notify */}
      {successMsg && (
        <div style={{ background: 'rgba(16, 185, 129, 0.05)', border: '1px solid var(--profit-green)', color: 'var(--text-primary)', padding: '16px', borderRadius: '12px', display: 'flex', gap: '12px', alignItems: 'center' }}>
          <CheckCircle2 className="text-profit" size={20} />
          <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{successMsg}</span>
        </div>
      )}

      {/* Grid: Stock Runway Analysis */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Package size={18} className="text-neon-cyan" /> Previsão de Runway de Estoque (InventoryForecastAI)
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
          {products.map((p, idx) => {
            // Simulated sales speed
            const salesVelocity = p.category === 'Camisetas' ? 4.5 : p.category === 'Bermudas' ? 2.1 : 1.2; 
            const runwayDays = Math.ceil(p.stock / salesVelocity);
            const status = runwayDays <= 5 ? 'Crítico' : runwayDays <= 12 ? 'Alerta' : 'Saudável';
            
            return (
              <div 
                key={idx} 
                className="glass-panel" 
                style={{ 
                  padding: '20px', 
                  background: 'rgba(255,255,255,0.01)', 
                  borderLeft: `4px solid ${status === 'Crítico' ? 'var(--risk-red)' : status === 'Alerta' ? 'var(--neon-purple)' : 'var(--profit-green)'}` 
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                  <div>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 600 }}>{p.name.split(' - ')[0]}</h4>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Categoria: {p.category}</span>
                  </div>
                  <span style={{ 
                    fontSize: '0.7rem', 
                    padding: '3px 8px', 
                    borderRadius: '4px',
                    fontWeight: 'bold',
                    background: status === 'Crítico' ? 'rgba(239, 68, 68, 0.1)' : status === 'Alerta' ? 'rgba(157, 78, 237, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                    color: status === 'Crítico' ? 'var(--risk-red)' : status === 'Alerta' ? 'var(--neon-purple)' : 'var(--profit-green)'
                  }}>
                    {status.toUpperCase()}
                  </span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', margin: '14px 0', padding: '10px 0', borderTop: '1px solid rgba(255,255,255,0.03)', borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                  <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Estoque Atual</div>
                    <div style={{ fontSize: '1.15rem', fontWeight: 'bold' }}>{p.stock} un</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Giro Diário Estimado</div>
                    <div style={{ fontSize: '1.15rem', fontWeight: 'bold' }}>{salesVelocity.toFixed(1)}/dia</div>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Runway Restante</div>
                    <div className={status === 'Crítico' ? 'text-risk' : 'text-neon-cyan'} style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>
                      {runwayDays} Dias
                    </div>
                  </div>
                  {status !== 'Saudável' && (
                    <div style={{ fontSize: '0.7rem', color: 'var(--risk-red)', textAlign: 'right', maxWidth: '140px' }}>
                      Risco de ruptura de estoque detectado!
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Double Column: Suppliers & Smart Restock Trigger */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        
        {/* Left: Supplier Profiles */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Truck size={16} className="text-neon-purple" /> Fornecedores de Streetwear Homologados
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {Object.entries(suppliers).map(([category, s]) => (
              <div 
                key={category} 
                style={{ 
                  padding: '12px 16px', 
                  background: 'rgba(255,255,255,0.01)', 
                  border: '1px solid var(--border-light)', 
                  borderRadius: '10px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{s.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Lead Time de Produção: {s.leadTime}</div>
                </div>
                <div style={{ textTransform: 'uppercase', fontSize: '0.7rem', border: '1px dashed var(--neon-purple)', padding: '4px 8px', borderRadius: '4px', color: 'var(--neon-purple)' }}>
                  {category}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Restock simulator form */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <PlusCircle size={16} className="text-neon-cyan" /> Simulação de Pedido de Compra
          </h3>

          <form onSubmit={handleRestock} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Produto para Reabastecer</label>
              <select 
                value={restockProduct} 
                onChange={(e) => setRestockProduct(e.target.value)} 
                className="form-select"
              >
                {products.map((p, idx) => (
                  <option key={idx} value={p.name}>{p.name}</option>
                ))}
              </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Quantidade</label>
                <input 
                  type="number" 
                  value={restockQty} 
                  onChange={(e) => setRestockQty(e.target.value)} 
                  className="form-input" 
                  min="50" 
                  step="50"
                />
              </div>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Lead Time Estimado</label>
                <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-light)', padding: '12px', borderRadius: '8px', fontSize: '0.85rem' }}>
                  {restockProduct.includes('Bermuda') ? '12 dias' : restockProduct.includes('Moletom') ? '15 dias' : '8 dias'}
                </div>
              </div>
            </div>

            <button type="submit" className="btn-premium" style={{ width: '100%', marginTop: '8px' }}>
              <Truck size={16} /> Disparar Ordem de Fabricação Sócio AI
            </button>
          </form>
        </div>

      </div>

    </div>
  );
}
