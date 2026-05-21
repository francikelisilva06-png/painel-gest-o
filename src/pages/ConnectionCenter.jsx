import React, { useState } from 'react';
import { 
  RefreshCw, CheckCircle, AlertTriangle, ToggleLeft, 
  ToggleRight, Terminal, HelpCircle, HardDrive, Link, Link2Off 
} from 'lucide-react';
import { useStore } from '../store';

export default function ConnectionCenter() {
  const { 
    connections, 
    syncLogs, 
    syncInterval, 
    setSyncInterval, 
    toggleConnection, 
    triggerManualSync 
  } = useStore();

  const [syncing, setSyncing] = useState(false);

  const handleManualSync = () => {
    setSyncing(true);
    triggerManualSync();
    setTimeout(() => {
      setSyncing(false);
    }, 1500);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '4px' }}>
            Connection Center <span className="text-neon-cyan">• Integrações</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Gerencie chaves de API, webhooks e sincronização de dados multicanais.
          </p>
        </div>
        
        <button 
          onClick={handleManualSync} 
          disabled={syncing}
          className="btn-premium"
          style={{ gap: '8px' }}
        >
          <RefreshCw size={16} className={syncing ? 'rotate-animation' : ''} style={{ animation: syncing ? 'spin 1s linear infinite' : 'none' }} />
          {syncing ? 'Sincronizando...' : 'Forçar Sincronização Geral'}
        </button>
      </div>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>

      {/* Grid: Global Channels Status */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
        {Object.entries(connections).map(([name, data]) => {
          const isConnected = data.status === 'connected';
          return (
            <div 
              key={name} 
              className="glass-panel" 
              style={{ 
                padding: '20px', 
                border: isConnected ? '1px solid rgba(16, 185, 129, 0.15)' : '1px solid rgba(255, 255, 255, 0.05)',
                background: isConnected ? 'rgba(16, 185, 129, 0.01)' : 'rgba(255, 255, 255, 0.01)' 
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <span style={{ fontSize: '0.95rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <HardDrive size={16} className={isConnected ? 'text-profit' : 'text-muted'} /> {name}
                </span>
                
                {/* Toggle button */}
                <button 
                  onClick={() => toggleConnection(name)}
                  style={{ background: 'transparent', border: 'none', cursor: 'pointer', outline: 'none' }}
                >
                  {isConnected ? (
                    <ToggleRight size={32} className="text-profit" />
                  ) : (
                    <ToggleLeft size={32} className="text-secondary" />
                  )}
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.8rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Status API:</span>
                  <span className={isConnected ? 'text-profit' : 'text-risk'} style={{ fontWeight: 'bold' }}>
                    {isConnected ? 'CONECTADO' : 'INATIVO'}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Latência de Resposta:</span>
                  <span>{data.latency}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Último Sync Webhook:</span>
                  <span>{data.lastSync}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Sync Frequency Config & Webhook Logs */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.8fr', gap: '24px' }}>
        
        {/* Frequency Panel */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Link size={18} className="text-neon-cyan" /> Frequência de Varredura API
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '20px' }}>
            Escolha o intervalo de consultas do crawler e webhook de vendas. Intervalos menores consomem mais largura de banda da API.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {[
              { mode: 'Tempo real', desc: 'Sincronização instantânea baseada em Webhooks' },
              { mode: '5 minutos', desc: 'Escaneamento rápido de lances e CTR' },
              { mode: '15 minutos', desc: 'Intervalo de segurança recomendado pela plataforma' },
              { mode: 'Manual', desc: 'Varredura forçada sob demanda do proprietário' }
            ].map((item) => (
              <div 
                key={item.mode}
                onClick={() => setSyncInterval(item.mode)}
                style={{ 
                  padding: '12px 16px', 
                  background: syncInterval === item.mode ? 'rgba(0, 242, 254, 0.03)' : 'rgba(255,255,255,0.01)', 
                  border: syncInterval === item.mode ? '1px solid var(--neon-cyan)' : '1px solid var(--border-light)', 
                  borderRadius: '10px',
                  cursor: 'pointer',
                  transition: 'var(--transition-smooth)'
                }}
              >
                <div style={{ fontSize: '0.85rem', fontWeight: 'bold', color: syncInterval === item.mode ? 'var(--neon-cyan)' : 'var(--text-primary)' }}>
                  {item.mode}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                  {item.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Logs Panel */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Terminal size={18} className="text-neon-purple" /> Webhook Integrations Console
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '16px' }}>
            Registro em tempo real das conexões e webhooks dos canais de streetwear.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '320px', overflowY: 'auto', background: 'rgba(7,6,15,0.6)', border: '1px solid var(--border-light)', borderRadius: '10px', padding: '12px', fontFamily: 'monospace' }}>
            {syncLogs.map((log) => (
              <div key={log.id} style={{ display: 'flex', gap: '10px', fontSize: '0.75rem', padding: '6px 0', borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                <span style={{ color: 'var(--text-muted)' }}>[{log.timestamp}]</span>
                <span className="text-neon-cyan" style={{ fontWeight: 'bold' }}>{log.source}:</span>
                <span style={{ color: 'var(--text-secondary)', flexGrow: 1 }}>{log.event}</span>
                <span className="text-profit">[OK]</span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
