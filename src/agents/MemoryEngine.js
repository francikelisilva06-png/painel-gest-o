class MemoryEngineClass {
  constructor() {
    this.campaignsMemory = [];
    this.approvalsMemory = [];
    this.productsMemory = [];
    this.resultsMemory = [];
    this.failuresMemory = [];
    this.successfulStrategies = [];
    
    this.loadFromStorage();
  }

  loadFromStorage() {
    try {
      const data = localStorage.getItem('partnerai_v6_memory');
      if (data) {
        const parsed = JSON.parse(data);
        this.campaignsMemory = parsed.campaignsMemory || [];
        this.approvalsMemory = parsed.approvalsMemory || [];
        this.productsMemory = parsed.productsMemory || [];
        this.resultsMemory = parsed.resultsMemory || [];
        this.failuresMemory = parsed.failuresMemory || [];
        this.successfulStrategies = parsed.successfulStrategies || [];
      } else {
        // Hydrate with initial pattern data
        this.failuresMemory = [
          { id: 101, type: 'cpa_spike', channel: 'Shopee Conta 3', details: 'CPA subiu para R$ 19.80 nas campanhas do Moletom Oversized Acid Wash.', timestamp: '14/05/2026' }
        ];
        this.successfulStrategies = [
          { id: 201, type: 'night_scaling', channel: 'TikTok Shop', details: 'Lances de moletons após 18h geram ROAS 22% maior.', timestamp: '12/05/2026' }
        ];
        this.saveToStorage();
      }
    } catch (e) {
      console.error('[MemoryEngine] Erro ao ler localStorage:', e);
    }
  }

  saveToStorage() {
    try {
      localStorage.setItem('partnerai_v6_memory', JSON.stringify({
        campaignsMemory: this.campaignsMemory,
        approvalsMemory: this.approvalsMemory,
        productsMemory: this.productsMemory,
        resultsMemory: this.resultsMemory,
        failuresMemory: this.failuresMemory,
        successfulStrategies: this.successfulStrategies
      }));
    } catch (e) {
      console.error('[MemoryEngine] Erro ao gravar localStorage:', e);
    }
  }

  recordCampaign(campaign) {
    this.campaignsMemory.push({ ...campaign, timestamp: new Date().toLocaleString() });
    this.saveToStorage();
  }

  recordApproval(approval) {
    this.approvalsMemory.push({ ...approval, timestamp: new Date().toLocaleString() });
    this.saveToStorage();
  }

  recordProduct(product) {
    this.productsMemory.push({ ...product, timestamp: new Date().toLocaleString() });
    this.saveToStorage();
  }

  recordResult(result) {
    this.resultsMemory.push({ ...result, timestamp: new Date().toLocaleString() });
    
    // Auto-learn patterns based on results
    if (result.roas && result.roas >= 3.5) {
      this.successfulStrategies.push({
        id: Date.now(),
        type: 'high_roas_pattern',
        channel: result.channel || 'Multicanal',
        details: `Produto ${result.name} atingiu ROAS excelente de ${result.roas}x com margem alta.`,
        timestamp: new Date().toLocaleString()
      });
    } else if (result.cpa && result.cpa > 18.00) {
      this.failuresMemory.push({
        id: Date.now(),
        type: 'high_cpa_leak',
        channel: result.channel || 'Multicanal',
        details: `CPA abusivo de R$ ${result.cpa.toFixed(2)} detectado no SKU ${result.name}.`,
        timestamp: new Date().toLocaleString()
      });
    }
    
    this.saveToStorage();
  }

  learnPatterns() {
    const findings = [];
    if (this.successfulStrategies.length > 0) {
      findings.push(`Padrão identificado: ${this.successfulStrategies[this.successfulStrategies.length - 1].details}`);
    }
    if (this.failuresMemory.length > 0) {
      findings.push(`Evitar repetição: ${this.failuresMemory[this.failuresMemory.length - 1].details}`);
    }
    return findings;
  }
}

export const MemoryEngine = new MemoryEngineClass();
export default MemoryEngine;
