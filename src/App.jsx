import React, { useState, useEffect } from 'react';
import { 
  BarChart3, ShieldAlert, Target, Award, Sparkles, 
  Package, Compass, MessageSquare, Settings, ShieldCheck,
  Activity, RefreshCw, LogOut, Terminal, Zap, ShoppingBag, Users, Coffee
} from 'lucide-react';

// Import Pages
import Dashboard from './pages/Dashboard';
import MissionControl from './pages/MissionControl';
import AdsManager from './pages/AdsManager';
import ProductManager from './pages/ProductManager';
import CreativeStudio from './pages/CreativeStudio';
import FinanceCenter from './pages/FinanceCenter';
import StockCenter from './pages/StockCenter';
import TrendRadar from './pages/TrendRadar';
import PartnerRoom from './pages/PartnerRoom';
import CEORoom from './pages/CEORoom';
import ConnectionCenter from './pages/ConnectionCenter';
import LiveMode from './pages/LiveMode';
import CompareAccounts from './pages/CompareAccounts';
import AIQueue from './pages/AIQueue';
import SettingsPage from './pages/Settings';
import BoardRoom from './pages/BoardRoom';
import AIHeadquarters from './pages/AIHeadquarters';
import AIHeadquartersLive from './pages/AIHeadquartersLive';
import AIOfficeSimulator from './pages/AIOfficeSimulator';

// Import Zustand Store
import { useStore } from './store';

export default function App() {
  // Bind all state and actions to our unified global store!
  const {
    page: activePage,
    setPage: setActivePage,
    activeChannel,
    setChannel: setActiveChannel,
    ordersToday,
    profitToday,
    revenueToday,
    roas,
    ctr,
    cpa,
    conversion,
    ticket,
    products,
    campaigns,
    approvals,
    resolvedApprovals,
    operationsTasks,
    memoryLogs,
    syncInterval,
    pushLiveOrder,
    approveApproval: handleApprove,
    rejectApproval: handleReject,
    toggleTask: handleToggleTask,
    createCampaignRequest: handleCreateCampaignRequest,
    createProductRequest: handleCreateProductRequest,
    restockProduct: handleRestockStock,
    saveStrategicSettings: handleSaveSettings
  } = useStore();

  // Command Dock Input
  const [dockInput, setDockInput] = useState('');
  const [dockAlert, setDockAlert] = useState('');

  // Background Loop simulated order ticker (runs every 12 seconds in "Tempo real" mode)
  useEffect(() => {
    let intervalId;
    if (syncInterval === 'Tempo real') {
      const cities = [
        'São Paulo - SP', 'Rio de Janeiro - RJ', 'Belo Horizonte - MG', 
        'Curitiba - PR', 'Porto Alegre - RS', 'Brasília - DF', 
        'Salvador - BA', 'Fortaleza - CE', 'Recife - PE', 'Goiânia - GO'
      ];
      const channels = ['Shopee Conta 1', 'Shopee Conta 2', 'Shopee Conta 3', 'TikTok Shop'];

      intervalId = setInterval(() => {
        if (products.length === 0) return;
        const randomCity = cities[Math.floor(Math.random() * cities.length)];
        const randomProduct = products[Math.floor(Math.random() * products.length)];
        const randomChannel = channels[Math.floor(Math.random() * channels.length)];

        pushLiveOrder({
          product: randomProduct.name,
          price: randomProduct.price,
          channel: randomChannel,
          city: randomCity
        });
      }, 12000); // 12-second intervals
    }
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [syncInterval, products, pushLiveOrder]);

  // Interactive Command Dock Parser V6
  const handleDockSubmit = (e) => {
    e.preventDefault();
    if (!dockInput) return;

    const lowerInput = dockInput.toLowerCase().trim();

    if (lowerInput === 'compare accounts') {
      setActivePage('compare');
      setDockInput('');
      setDockAlert('Comando V6 executado! Abrindo Painel Comparativo e Simulador de Contas...');
      setTimeout(() => setDockAlert(''), 3000);
    } 
    else if (lowerInput === 'show bad campaigns') {
      setActivePage('ads');
      setDockInput('');
      setDockAlert('Comando V6 executado! Filtrando anúncios de baixo ROAS / CPA crítico...');
      setTimeout(() => setDockAlert(''), 3000);
    } 
    else if (lowerInput === 'show champion products') {
      setActivePage('dashboard');
      setDockInput('');
      setDockAlert('Comando V6 executado! Rastreando produtos campeões no Dashboard...');
      setTimeout(() => setDockAlert(''), 3000);
    }
    else if (lowerInput === 'create hoodie campaign') {
      setActivePage('ads');
      setDockInput('');
      setDockAlert('Comando V6 executado! Abrindo templates e gerando criativos de Moletons/Hoodies...');
      setTimeout(() => setDockAlert(''), 3000);
    }
    else if (lowerInput === 'predict sales') {
      setActivePage('stock');
      setDockInput('');
      setDockAlert('Comando V6 executado! Abrindo simulação de Runway e Previsão de Giro no Stock Center...');
      setTimeout(() => setDockAlert(''), 3000);
    }
    else if (lowerInput === 'show last 30 days profit') {
      setActivePage('finance');
      setDockInput('');
      setDockAlert('Comando V6 executado! Carregando balanço financeiro e margens no Finance Center...');
      setTimeout(() => setDockAlert(''), 3000);
    }
    else if (lowerInput === 'board room' || lowerInput === 'reunião' || lowerInput === 'reuniao') {
      setActivePage('office-sim');
      setDockInput('');
      setDockAlert('Direcionando para o PartnerAI Office World (Mesas de Alinhamento)...');
      setTimeout(() => setDockAlert(''), 3000);
    }
    else if (lowerInput === 'ai hq' || lowerInput === 'hq' || lowerInput === 'escritório' || lowerInput === 'escritorio') {
      setActivePage('office-sim');
      setDockInput('');
      setDockAlert('Inspecionando os Departamentos no PartnerAI Office World...');
      setTimeout(() => setDockAlert(''), 3000);
    }
    else if (lowerInput === 'ai hq v7' || lowerInput === 'hq live' || lowerInput === 'v7' || lowerInput === 'hq v7' || lowerInput === 'live hq') {
      setActivePage('office-sim');
      setDockInput('');
      setDockAlert('Direcionando para o PartnerAI Office World Live...');
      setTimeout(() => setDockAlert(''), 3000);
    }
    else if (lowerInput === 'ai office' || lowerInput === 'v8' || lowerInput === 'simulador' || lowerInput === 'jogo' || lowerInput === 'office sim') {
      setActivePage('office-sim');
      setDockInput('');
      setDockAlert('Iniciando o PartnerAI Office World Simulator...');
      setTimeout(() => setDockAlert(''), 3000);
    }
    else if (lowerInput.includes('fila') || lowerInput.includes('queue') || lowerInput.includes('ai queue')) {
      setActivePage('queue');
      setDockInput('');
      setDockAlert('Direcionando para a Fila de Execução IA...');
      setTimeout(() => setDockAlert(''), 3000);
    }
    else if (lowerInput.includes('live') || lowerInput.includes('hud') || lowerInput.includes('telemetria')) {
      setActivePage('live');
      setDockInput('');
      setDockAlert('Iniciando Live Monitoring HUD em tempo real...');
      setTimeout(() => setDockAlert(''), 3000);
    }
    else if (lowerInput.includes('conexão') || lowerInput.includes('sync')) {
      setActivePage('connections');
      setDockInput('');
      setDockAlert('Abrindo Connection Center...');
      setTimeout(() => setDockAlert(''), 3000);
    }
    else {
      setDockAlert('Comando V6 não reconhecido. Tente "board room", "ai hq", "compare accounts", "show bad campaigns"');
      setTimeout(() => setDockAlert(''), 5000);
    }
  };

  return (
    <div className="app-container">
      
      {/* 1. Sidebar Navigation Menu */}
      <aside className="sidebar">
        
        {/* Brand / Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '28px', paddingLeft: '8px' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg, var(--neon-cyan) 0%, var(--neon-purple) 100%)', display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'center' }}>
            <Activity size={18} style={{ color: '#07060f' }} />
          </div>
          <div>
            <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 'bold', fontSize: '1.05rem', display: 'block', letterSpacing: '-0.02em' }}>PartnerAI</span>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Commerce OS • V6.0</span>
          </div>
        </div>

        {/* Channels selector */}
        <div style={{ marginBottom: '20px', background: 'rgba(255,255,255,0.02)', padding: '10px', borderRadius: '10px', border: '1px solid var(--border-light)' }}>
          <label style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px', fontWeight: 'bold', letterSpacing: '0.05em' }}>Canal Selecionado</label>
          <select 
            value={activeChannel} 
            onChange={(e) => setActiveChannel(e.target.value)} 
            className="form-select"
            style={{ padding: '6px', fontSize: '0.75rem' }}
          >
            <option value="all">Sincronização Total</option>
            <option value="Shopee Conta 1">Shopee Conta 1</option>
            <option value="Shopee Conta 2">Shopee Conta 2</option>
            <option value="Shopee Conta 3">Shopee Conta 3</option>
            <option value="TikTok Shop">TikTok Shop</option>
          </select>
        </div>

        {/* Sidebar Navigation */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '2px', flexGrow: 1, overflowY: 'auto', paddingRight: '4px' }}>
          <a href="#" onClick={() => setActivePage('dashboard')} className={`nav-link ${activePage === 'dashboard' ? 'active' : ''}`}>
            <BarChart3 size={16} /> Dashboard
          </a>
          <a href="#" onClick={() => setActivePage('mission')} className={`nav-link ${activePage === 'mission' ? 'active' : ''}`}>
            <ShieldAlert size={16} /> Mission Control
          </a>
          <a href="#" onClick={() => setActivePage('ads')} className={`nav-link ${activePage === 'ads' ? 'active' : ''}`}>
            <Target size={16} /> Ads Manager
          </a>
          <a href="#" onClick={() => setActivePage('product')} className={`nav-link ${activePage === 'product' ? 'active' : ''}`}>
            <ShoppingBag size={16} /> Product Catalog
          </a>
          <a href="#" onClick={() => setActivePage('creative')} className={`nav-link ${activePage === 'creative' ? 'active' : ''}`}>
            <Sparkles size={16} /> Creative Studio
          </a>
          <a href="#" onClick={() => setActivePage('finance')} className={`nav-link ${activePage === 'finance' ? 'active' : ''}`}>
            <Award size={16} /> Finance Center
          </a>
          <a href="#" onClick={() => setActivePage('stock')} className={`nav-link ${activePage === 'stock' ? 'active' : ''}`}>
            <Package size={16} /> Stock Center
          </a>
          <a href="#" onClick={() => setActivePage('trends')} className={`nav-link ${activePage === 'trends' ? 'active' : ''}`}>
            <Compass size={16} /> Trend Radar
          </a>
          <a href="#" onClick={() => setActivePage('partner')} className={`nav-link ${activePage === 'partner' ? 'active' : ''}`}>
            <MessageSquare size={16} /> Partner Room
          </a>
          <a href="#" onClick={() => setActivePage('compare')} className={`nav-link ${activePage === 'compare' ? 'active' : ''}`}>
            <Zap size={16} className="text-neon-cyan" /> Comparar Contas
          </a>
          <a href="#" onClick={() => setActivePage('live')} className={`nav-link ${activePage === 'live' ? 'active' : ''}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Activity size={16} className="text-neon-pink" /> Live HUD
            </span>
            <span className="glowing-dot red" style={{ width: '6px', height: '6px', marginRight: '4px' }}></span>
          </a>
          <a href="#" onClick={() => setActivePage('queue')} className={`nav-link ${activePage === 'queue' ? 'active' : ''}`}>
            <Sparkles size={16} className="text-neon-purple" /> AI Queue
          </a>
          
          <a href="#" onClick={() => setActivePage('office-sim')} className={`nav-link ${activePage === 'office-sim' ? 'active' : ''}`}>
            <Coffee size={16} className="text-neon-cyan" /> PartnerAI Office World
          </a>

          <a href="#" onClick={() => setActivePage('connections')} className={`nav-link ${activePage === 'connections' ? 'active' : ''}`}>
            <RefreshCw size={16} className="text-neon-purple" /> Connection Center
          </a>
          <a href="#" onClick={() => setActivePage('ceo')} className={`nav-link ${activePage === 'ceo' ? 'active' : ''}`}>
            <Settings size={16} /> CEO Room
          </a>
          <a href="#" onClick={() => setActivePage('settings')} className={`nav-link ${activePage === 'settings' ? 'active' : ''}`}>
            <Settings size={16} className="text-neon-cyan" /> Settings V5
          </a>
        </nav>

        {/* Connected Sync status */}
        <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 8px', borderTop: '1px solid var(--border-light)', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
          <span className="glowing-dot cyan"></span>
          <span>Sócio AI V6 Ativo</span>
        </div>
      </aside>

      {/* 2. Main Work Content */}
      <main className="main-content">
        
        {/* Dynamic header / KPIs overview */}
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px', borderBottom: '1px solid var(--border-light)', paddingBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              <span className="glowing-dot green"></span> Sistema Saudável
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              <RefreshCw size={14} /> Latência API: 24ms
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Meta Diária (Fase 1)</span>
              <div style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>{ordersToday} / 40 pedidos</div>
            </div>
            {/* Target Progress Bar */}
            <div style={{ width: '80px', height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{ width: `${Math.min((ordersToday / 40) * 100, 100)}%`, height: '100%', background: 'linear-gradient(90deg, var(--neon-cyan), var(--neon-purple))' }} />
            </div>
          </div>
        </header>

        {/* Dynamic pages route resolver */}
        {activePage === 'dashboard' && (
          <Dashboard 
            ordersToday={ordersToday}
            profitToday={profitToday}
            roas={roas}
            ctr={ctr}
            cpa={cpa}
            conversion={conversion}
            ticket={ticket}
            activeChannel={activeChannel}
            products={products}
            onNavigate={setActivePage}
          />
        )}

        {activePage === 'mission' && (
          <MissionControl 
            approvals={approvals}
            onApprove={handleApprove}
            onReject={handleReject}
            resolvedApprovals={resolvedApprovals}
            operationsTasks={operationsTasks}
            onToggleTask={handleToggleTask}
          />
        )}

        {activePage === 'ads' && (
          <AdsManager 
            campaigns={campaigns}
            onCreateCampaignRequest={handleCreateCampaignRequest}
            activeChannel={activeChannel}
            products={products}
          />
        )}

        {activePage === 'product' && (
          <ProductManager 
            products={products}
            onCreateProductRequest={handleCreateProductRequest}
            activeChannel={activeChannel}
          />
        )}

        {activePage === 'creative' && (
          <CreativeStudio 
            products={products}
          />
        )}

        {activePage === 'finance' && (
          <FinanceCenter 
            ordersToday={ordersToday}
            profitToday={profitToday}
            roas={roas}
            products={products}
          />
        )}

        {activePage === 'stock' && (
          <StockCenter 
            products={products}
            onRestockStock={handleRestockStock}
          />
        )}

        {activePage === 'trends' && (
          <TrendRadar 
            onNavigate={setActivePage}
          />
        )}

        {activePage === 'partner' && (
          <PartnerRoom 
            products={products}
            onCreateCampaignRequest={handleCreateCampaignRequest}
            onNavigate={setActivePage}
          />
        )}

        {activePage === 'ceo' && (
          <CEORoom 
            memoryLogs={memoryLogs}
            onSaveSettings={handleSaveSettings}
          />
        )}

        {activePage === 'connections' && (
          <ConnectionCenter />
        )}

        {activePage === 'live' && (
          <LiveMode />
        )}

        {activePage === 'compare' && (
          <CompareAccounts />
        )}

        {activePage === 'queue' && (
          <AIQueue />
        )}

        {activePage === 'settings' && (
          <SettingsPage />
        )}

        {activePage === 'board' && (
          <BoardRoom />
        )}

        {activePage === 'hq' && (
          <AIHeadquarters />
        )}

        {activePage === 'hq-live' && (
          <AIHeadquartersLive />
        )}

        {activePage === 'office-sim' && (
          <AIOfficeSimulator />
        )}

        {/* Extra margin for dock */}
        <div style={{ height: '80px' }} />
      </main>

      {/* 3. Floating Bottom Command Dock */}
      <div className="command-dock-container">
        
        {/* Helper Alert Toast above dock */}
        {dockAlert && (
          <div style={{ background: 'var(--bg-panel)', backdropFilter: 'blur(16px)', border: '1px solid var(--neon-cyan)', color: 'var(--text-primary)', padding: '10px 16px', borderRadius: '12px', fontSize: '0.8rem', textAlign: 'center', marginBottom: '8px', boxShadow: '0 8px 24px rgba(0,0,0,0.5)' }}>
            {dockAlert}
          </div>
        )}

        <form onSubmit={handleDockSubmit} className="command-dock-bar">
          <Terminal size={18} className="text-neon-cyan" />
          
          <input 
            type="text" 
            value={dockInput}
            onChange={(e) => setDockInput(e.target.value)}
            placeholder="Atalhos V6 (ex: board room, ai hq, compare accounts, show bad campaigns)"
            className="command-dock-input"
          />

          <span className="command-badge">Enter para rodar</span>
        </form>
      </div>

    </div>
  );
}
