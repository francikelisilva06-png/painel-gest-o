import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, Sparkles, User, Terminal, HelpCircle, 
  Play, TrendingUp, Check, AlertTriangle, ArrowRight 
} from 'lucide-react';

export default function PartnerRoom({ 
  products, 
  onCreateCampaignRequest,
  onNavigate 
}) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: 'Olá! Sou seu Sócio Operacional de Inteligência Artificial. Estou integrado ao seu catálogo de streetwear, contas Shopee e TikTok Shop. Como posso te ajudar a crescer hoje?',
      timestamp: '15:40'
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const presets = [
    "mostrar produtos com ROAS baixo",
    "comparar contas Shopee",
    "criar campanha moletom",
    "mostrar lucro últimos 30 dias"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (text) => {
    if (!text) return;
    
    // Add user message
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages(prev => [...prev, userMsg]);
    setInputVal('');
    setIsTyping(true);

    // Simulate AI response with rich widgets
    setTimeout(() => {
      let aiResponseText = '';
      let richWidget = null;

      const lowerText = text.toLowerCase();

      if (lowerText.includes('roas baixo') || lowerText.includes('baixo roas')) {
        aiResponseText = 'Entendido. Rodei o Ads Agent e identifiquei 2 produtos operando abaixo do target de ROAS de 3.5x nas contas de Shopee:';
        richWidget = (
          <div className="glass-panel" style={{ padding: '16px', border: '1px solid rgba(239, 68, 68, 0.2)', marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--risk-red)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <AlertTriangle size={14} /> Produtos de Baixo ROAS (Ads Agent)
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px', background: 'rgba(255,255,255,0.01)', borderRadius: '6px' }}>
                <span>Moletom Puff Print (Shopee Conta 3)</span>
                <span className="text-risk" style={{ fontWeight: 'bold' }}>ROAS 1.8x (CPA R$ 22.40)</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px', background: 'rgba(255,255,255,0.01)', borderRadius: '6px' }}>
                <span>Camiseta Heavy Acid Wash (Shopee Conta 1)</span>
                <span className="text-risk" style={{ fontWeight: 'bold' }}>ROAS 2.4x (CPA R$ 16.80)</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
              <button onClick={() => onNavigate('ads')} className="btn-premium" style={{ padding: '6px 12px', fontSize: '0.7rem' }}>
                Reestruturar Lances no Ads Manager
              </button>
            </div>
          </div>
        );
      } 
      
      else if (lowerText.includes('comparar') || lowerText.includes('contas')) {
        aiResponseText = 'Com certeza! Puxei o faturamento comparativo consolidado das suas 3 contas Shopee no dia de hoje:';
        richWidget = (
          <div className="glass-panel" style={{ padding: '16px', border: '1px solid rgba(0, 242, 254, 0.2)', marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--neon-cyan)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Terminal size={14} /> Comparativo de Contas Shopee
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px', fontSize: '0.75rem', textAlign: 'center' }}>
              <div style={{ background: 'rgba(255,255,255,0.01)', padding: '10px', borderRadius: '8px' }}>
                <strong>Conta 1</strong>
                <div className="text-neon-cyan" style={{ fontSize: '1rem', fontWeight: 'bold', margin: '4px 0' }}>R$ 479,20</div>
                <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>ROAS 3.1x</span>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.01)', padding: '10px', borderRadius: '8px', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                <strong>Conta 2</strong>
                <div className="text-profit" style={{ fontSize: '1rem', fontWeight: 'bold', margin: '4px 0' }}>R$ 599,00</div>
                <span className="text-profit" style={{ fontSize: '0.65rem', fontWeight: 'bold' }}>ROAS 4.2x (Top)</span>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.01)', padding: '10px', borderRadius: '8px' }}>
                <strong>Conta 3</strong>
                <div className="text-risk" style={{ fontSize: '1rem', fontWeight: 'bold', margin: '4px 0' }}>R$ 119,80</div>
                <span className="text-risk" style={{ fontSize: '0.65rem', fontWeight: 'bold' }}>ROAS 1.8x</span>
              </div>
            </div>

            <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
              <strong>Sugestão Finance Agent:</strong> Recomendo pausar campanhas não lucrativas na Conta 3 e reforçar o orçamento da Conta 2.
            </div>
          </div>
        );
      } 
      
      else if (lowerText.includes('criar campanha') || lowerText.includes('moletom')) {
        aiResponseText = 'Entendido! O Creative Agent estruturou o rascunho de uma nova campanha de streetwear para moletons na Shopee Conta 2. Revise e envie para aprovação:';
        richWidget = (
          <div className="glass-panel" style={{ padding: '16px', border: '1px solid var(--border-active)', marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--neon-purple)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Sparkles size={14} /> Nova Campanha IA: Moletom Oversized
            </div>

            <div style={{ fontSize: '0.75rem', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div><strong>Canal:</strong> Shopee Conta 2 (ROAS Campeão)</div>
              <div><strong>Orçamento Diário:</strong> R$ 35,00</div>
              <div><strong>Foco da Estampa:</strong> Moletom Oversized Acid Wash Heavy Cotton</div>
              <div style={{ background: 'rgba(7,6,15,0.6)', padding: '8px', borderRadius: '6px', fontSize: '0.7rem', border: '1px solid var(--border-light)', fontStyle: 'italic' }}>
                "Sinta a textura do streetwear pesado. Caimento boxy autêntico de 280 GSM estruturado."
              </div>
            </div>

            <button 
              onClick={() => {
                onCreateCampaignRequest({
                  name: 'Campanha Automática Moletom Acid Wash',
                  channel: 'Shopee Conta 2',
                  product: 'Moletom Oversized Acid Wash',
                  budget: 35.00,
                  targetRoas: 3.8
                });
                setMessages(prev => [...prev, {
                  id: Date.now() + 10,
                  sender: 'ai',
                  text: 'Campanha gerada! Solicitação de orçamento e criativo enviada com sucesso para a central de aprovações do Mission Control.',
                  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                }]);
              }} 
              className="btn-premium" 
              style={{ width: '100%', padding: '8px', fontSize: '0.75rem' }}
            >
              Enviar Solicitação de Orçamento
            </button>
          </div>
        );
      } 
      
      else if (lowerText.includes('lucro') || lowerText.includes('30 dias')) {
        aiResponseText = 'Processando... O Finance Agent compilou o faturamento vs lucro líquido consolidado dos últimos 30 dias da sua operação:';
        richWidget = (
          <div className="glass-panel" style={{ padding: '16px', border: '1px solid rgba(157, 78, 237, 0.2)', marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--neon-purple)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <TrendingUp size={14} /> Relatório Consolidado (30 Dias)
            </div>

            <div style={{ fontSize: '0.75rem', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Faturamento Total:</span>
                <strong>R$ 31.954,20</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Custo com Anúncios (CPA):</span>
                <strong>R$ 6.120,00 (19.1%)</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Custo de Fábrica das Peças:</span>
                <strong>R$ 9.600,00</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-light)', paddingTop: '6px', color: 'var(--profit-green)', fontWeight: 'bold' }}>
                <span>Lucro Líquido Real:</span>
                <span>R$ 10.158,20 (31.8% margem)</span>
              </div>
            </div>

            <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>
              Lucro consolidado ultrapassou a projeção base em 8.4% devido à otimização orgânica de criativos.
            </div>
          </div>
        );
      } 
      
      else {
        aiResponseText = 'Compreendi sua mensagem. Como sócio inteligente de streetwear, posso rodar diagnósticos específicos sobre ROAS, estoque, margem de lucro ou redigir copys para seus canais. Tente usar um dos comandos abaixo para obter componentes interativos!';
        richWidget = (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '10px' }}>
            {presets.map((p, idx) => (
              <button 
                key={idx} 
                onClick={() => handleSend(p)}
                className="command-badge"
                style={{ cursor: 'pointer', border: '1px solid var(--neon-cyan)', color: 'var(--neon-cyan)' }}
              >
                {p}
              </button>
            ))}
          </div>
        );
      }

      const aiMsg = {
        id: Date.now() + 1,
        sender: 'ai',
        text: aiResponseText,
        widget: richWidget,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 120px)', gap: '16px' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: '2px' }}>
            Partner Room <span className="text-neon-cyan">• Canal Direto</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            Dialogue com o cérebro integrado do seu negócio de streetwear.
          </p>
        </div>
        <span className="command-badge" style={{ borderColor: 'var(--neon-cyan)', color: 'var(--neon-cyan)' }}>Sócio Conectado</span>
      </div>

      {/* Main chat window layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1.2fr', gap: '20px', flexGrow: 1, minHeight: 0 }}>
        
        {/* Chat Pane */}
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: '16px' }}>
          
          {/* Scrollable Message Box */}
          <div style={{ flexGrow: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px', paddingRight: '6px', marginBottom: '16px' }}>
            {messages.map((m) => (
              <div 
                key={m.id} 
                style={{ 
                  display: 'flex', 
                  justifyContent: m.sender === 'user' ? 'flex-end' : 'flex-start',
                  gap: '12px'
                }}
              >
                {m.sender !== 'user' && (
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--neon-cyan) 0%, var(--neon-purple) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#07060f', fontWeight: 'bold', fontSize: '0.75rem', flexShrink: 0 }}>
                    AI
                  </div>
                )}
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', maxWidth: '75%' }}>
                  <div 
                    style={{ 
                      background: m.sender === 'user' ? 'rgba(0, 242, 254, 0.05)' : 'rgba(255, 255, 255, 0.02)',
                      border: m.sender === 'user' ? '1px solid rgba(0, 242, 254, 0.2)' : '1px solid var(--border-light)',
                      padding: '12px 16px',
                      borderRadius: m.sender === 'user' ? '16px 16px 2px 16px' : '16px 16px 16px 2px',
                      fontSize: '0.85rem',
                      color: 'var(--text-primary)',
                      lineHeight: '1.4'
                    }}
                  >
                    {m.text}
                    {m.widget}
                  </div>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textAlign: m.sender === 'user' ? 'right' : 'left' }}>
                    {m.timestamp}
                  </span>
                </div>

                {m.sender === 'user' && (
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.06)', border: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <User size={14} className="text-neon-cyan" />
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--neon-cyan) 0%, var(--neon-purple) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#07060f', fontWeight: 'bold', fontSize: '0.75rem', flexShrink: 0 }}>
                  AI
                </div>
                <div className="typing-indicator"><span></span><span></span><span></span></div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Form Input */}
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(inputVal); }}
            style={{ 
              display: 'flex', 
              gap: '10px', 
              borderTop: '1px solid var(--border-light)', 
              paddingTop: '12px',
              flexShrink: 0 
            }}
          >
            <input 
              type="text" 
              value={inputVal} 
              onChange={(e) => setInputVal(e.target.value)} 
              placeholder="Digite um comando ou tire uma dúvida sobre sua operação..." 
              className="form-input"
            />
            <button type="submit" className="btn-premium" style={{ padding: '12px 18px' }}>
              <Send size={16} />
            </button>
          </form>

        </div>

        {/* Right Info: Preset Command Dock & System Integration Details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          <div className="glass-panel" style={{ padding: '20px' }}>
            <h3 style={{ fontSize: '0.95rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
              <Terminal size={14} className="text-neon-cyan" /> Sugestões de Comandos Rápidos
            </h3>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Clique em qualquer uma das opções abaixo para que o Sócio IA execute a ação instantaneamente:
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {presets.map((preset, idx) => (
                <button 
                  key={idx} 
                  onClick={() => handleSend(preset)}
                  className="btn-secondary" 
                  style={{ 
                    justifyContent: 'flex-start', 
                    padding: '10px 12px', 
                    fontSize: '0.75rem', 
                    textAlign: 'left'
                  }}
                >
                  <ArrowRight size={12} className="text-neon-cyan" /> {preset}
                </button>
              ))}
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '20px', flexGrow: 1 }}>
            <h3 style={{ fontSize: '0.95rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
              <Sparkles size={14} className="text-neon-purple" /> Agentes Conectados à Conversa
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.75rem' }}>
              <div style={{ display: 'flex', gap: '8px', background: 'rgba(255,255,255,0.01)', padding: '8px', borderRadius: '6px' }}>
                <span className="text-neon-cyan" style={{ fontWeight: 'bold' }}>Ads Agent:</span>
                <span style={{ color: 'var(--text-secondary)' }}>Mapeamento de CPA, ROAS e bids nas 3 contas Shopee.</span>
              </div>
              <div style={{ display: 'flex', gap: '8px', background: 'rgba(255,255,255,0.01)', padding: '8px', borderRadius: '6px' }}>
                <span className="text-neon-pink" style={{ fontWeight: 'bold' }}>Creative Agent:</span>
                <span style={{ color: 'var(--text-secondary)' }}>Fórmula de copywriting de alta taxa de cliques.</span>
              </div>
              <div style={{ display: 'flex', gap: '8px', background: 'rgba(255,255,255,0.01)', padding: '8px', borderRadius: '6px' }}>
                <span className="text-neon-purple" style={{ fontWeight: 'bold' }}>Finance Agent:</span>
                <span style={{ color: 'var(--text-secondary)' }}>DRE de lucro líquido real e custo da comissão de canais.</span>
              </div>
              <div style={{ display: 'flex', gap: '8px', background: 'rgba(255,255,255,0.01)', padding: '8px', borderRadius: '6px' }}>
                <span className="text-profit" style={{ fontWeight: 'bold' }}>Operations Agent:</span>
                <span style={{ color: 'var(--text-secondary)' }}>Identificação de gargalos e repriorização de rotinas.</span>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
