// Unified Zustand Facade - Coordinates the 7 sub-stores for PartnerAI Commerce OS V5
import { useAppStore } from './store/appStore';
import { useAdsStore } from './store/adsStore';
import { useFinanceStore } from './store/financeStore';
import { useInventoryStore } from './store/inventoryStore';
import { useCrmStore } from './store/crmStore';
import { useAiStore } from './store/aiStore';
import { useTrendStore } from './store/trendStore';

export const useStore = () => {
  const app = useAppStore();
  const ads = useAdsStore();
  const finance = useFinanceStore();
  const inventory = useInventoryStore();
  const crm = useCrmStore();
  const ai = useAiStore();
  const trend = useTrendStore();

  // Core modifiers coordinating cross-store effects
  const approveApproval = (id) => {
    const item = ai.approvals.find(a => a.id === id);
    if (!item) return;

    let extraOrders = 0;
    let extraProfit = 0.00;
    let extraRevenue = 0.00;
    let newRoas = ads.roas;
    let newCpa = ads.cpa;

    if (item.type === 'budget') {
      extraOrders = 6;
      extraProfit = 48.00; // 6 orders * R$ 8.00 profit
      extraRevenue = 6 * 59.90;
      newRoas = ads.roas + 0.2;
      ads.updateCampaignBudget(item.id, item.metadata?.budget || 80.00);
    } else if (item.type === 'pause') {
      newCpa = ads.cpa - 0.70;
      newRoas = ads.roas + 0.3;
      ads.toggleCampaignStatus(item.id);
    } else if (item.type === 'publish') {
      inventory.addProduct(item.metadata);
    } else if (item.type === 'campaign') {
      ads.addCampaign(item.metadata);
    }

    // Apply financial adjustments
    if (extraOrders > 0) {
      finance.incrementOrders(extraOrders, 59.90, 8.00);
    }
    ads.setAdMetrics({ roas: newRoas, cpa: newCpa });

    // Update AI logs
    ai.resolveApproval(id, 'approved');
    ai.pushMemoryLog({
      id: Date.now(),
      timestamp: new Date().toLocaleString(),
      type: 'strategy_learned',
      title: `Aprovado: ${item.title}`,
      description: `Ação executada com base no raciocínio do ${item.agent} para o canal ${item.channel}.`
    });
  };

  const rejectApproval = (id) => {
    const item = ai.approvals.find(a => a.id === id);
    if (!item) return;

    ai.resolveApproval(id, 'rejected');
    ai.pushMemoryLog({
      id: Date.now(),
      timestamp: new Date().toLocaleString(),
      type: 'error_prevented',
      title: `Rejeitado: ${item.title}`,
      description: `Ação recomendada pelo ${item.agent} abortada sob governança manual do proprietário.`
    });
  };

  const editAndApproveApproval = (id, newBudget) => {
    const item = ai.approvals.find(a => a.id === id);
    if (!item) return;

    const extraOrders = item.product === 'Camiseta Urban Black' ? 4 : 5;
    const extraProfit = extraOrders * 8.00;
    const extraRevenue = extraOrders * 59.90;

    finance.incrementOrders(extraOrders, 59.90, 8.00);
    ads.updateCampaignBudget(id, newBudget);

    ai.resolveApproval(id, 'approved', {
      title: `${item.title} (Editado: R$ ${newBudget.toFixed(2)})`,
      description: `Ajustado para R$ ${newBudget.toFixed(2)} e aprovado pelo proprietário.`
    });

    ai.pushMemoryLog({
      id: Date.now(),
      timestamp: new Date().toLocaleString(),
      type: 'strategy_learned',
      title: `Editado e Aprovado: ${item.title}`,
      description: `Orçamento otimizado para R$ ${newBudget.toFixed(2)} pelo proprietário.`
    });
  };

  const createCampaignRequest = (data) => {
    const newApproval = {
      id: Date.now(),
      agent: 'Creative Agent',
      channel: data.channel,
      type: 'campaign',
      title: `Criar Campanha: ${data.name}`,
      description: `Lançar anúncio para ${data.product} com orçamento de R$ ${data.budget.toFixed(2)}/dia na conta.`,
      reasoning: `Demanda de streetwear aquecida para este SKU. Target de ROAS configurado para ${data.targetRoas}x.`,
      risk: 'Lances de leilão iniciais podem oscilar nas primeiras 48 horas.',
      impact: `Aumentará captação orgânica e de tráfego pago na conta vinculada.`,
      status: 'pending',
      metadata: {
        id: Date.now() + 1,
        name: data.name,
        channel: data.channel,
        budget: data.budget,
        status: 'active',
        ctr: 2.9,
        cpa: 11.50,
        roas: data.targetRoas
      }
    };
    ai.addApproval(newApproval);
  };

  const createProductRequest = (data) => {
    const newApproval = {
      id: Date.now(),
      agent: 'SmartCatalogManager',
      channel: data.channel,
      type: 'publish',
      title: `Publicar SKU: ${data.name.split(' - ')[0]}`,
      description: `Cadastrar e sincronizar produto com estoque inicial de ${data.stock} un e preço R$ ${data.price.toFixed(2)}.`,
      reasoning: 'Item atende a padrões de streetwear de alta conversão (lavagem estonada, corte boxy).',
      risk: 'Grade inicial limitada. Risco de ruptura de estoque rápida se ROAS > 4.0x.',
      impact: 'Potencial de faturamento adicional de R$ 2.990,00 na grade de streetwear.',
      status: 'pending',
      metadata: {
        name: data.name,
        category: data.category,
        stock: data.stock,
        cost: data.cost,
        price: data.price,
        sales: 0,
        channel: data.channel,
        roas: 3.5,
        cpa: 12.00
      }
    };
    ai.addApproval(newApproval);
  };

  const pushLiveOrder = (order) => {
    const timestamp = new Date().toTimeString().split(' ')[0];
    const newOrder = {
      id: Date.now(),
      timestamp,
      product: order.product,
      price: order.price,
      channel: order.channel,
      city: order.city,
      status: 'completed'
    };

    finance.incrementOrders(1, order.price, 8.00);
    crm.pushLiveOrder(newOrder);
    crm.pushSyncLog({
      id: Date.now(),
      timestamp,
      source: order.channel,
      event: `Novo pedido integrado: R$ ${order.price.toFixed(2)} (${order.product})`,
      status: 'success'
    });
  };

  const triggerManualSync = () => {
    const timestamp = new Date().toTimeString().split(' ')[0];
    const newLog = {
      id: Date.now(),
      timestamp,
      source: 'Central API',
      event: 'Manual Sync: Varredura de webhook forçada em todas as conexões',
      status: 'success'
    };
    crm.pushSyncLog(newLog);
    ai.pushMemoryLog({
      id: Date.now() + 1,
      timestamp: new Date().toLocaleString(),
      type: 'strategy_learned',
      title: 'Varredura Forçada de Webhook',
      description: 'Sincronização manual acionada pelo proprietário para limpar filas de pedidos suspensos.'
    });
  };

  // Return flat consolidated state and modifiers identical to V4 format to ensure 100% component compatibility
  return {
    ...app,
    ...ads,
    ...finance,
    ...inventory,
    ...crm,
    ...ai,
    ...trend,
    
    approveApproval,
    rejectApproval,
    editAndApproveApproval,
    createCampaignRequest,
    createProductRequest,
    pushLiveOrder,
    triggerManualSync
  };
};
