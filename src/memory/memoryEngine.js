// PartnerAI V5 Memory Engine - Implements cognitive strategy learning & mistake avoidance
export const memoryEngine = {
  learnStrategy(result, currentMemory = []) {
    const thresholdRoas = 3.5;
    const criticalCpa = 18.00;
    const learned = [];

    if (result.roas >= thresholdRoas && result.sales > 50) {
      learned.push({
        id: Date.now(),
        timestamp: new Date().toLocaleString(),
        type: 'strategy_learned',
        title: `Estratégia Ganhadora Rastreada: ${result.name}`,
        description: `O SKU ${result.name} superou o ROAS de ${result.roas}x com margem positiva. Recomenda-se manter lances altos.`
      });
    }

    if (result.cpa > criticalCpa) {
      learned.push({
        id: Date.now() + 1,
        timestamp: new Date().toLocaleString(),
        type: 'error_prevented',
        title: `Prevenção de Erros Diários: CPA Crítico em ${result.name}`,
        description: `Lances agressivos na campanha do ${result.name} atingiram CPA de R$ ${result.cpa.toFixed(2)}. Memória bloqueia lances similares automáticos para evitar vazamento financeiro.`
      });
    }

    return [...learned, ...currentMemory];
  },

  getSuccessRatio(resolvedApprovals) {
    const total = resolvedApprovals.length;
    if (total === 0) return 0;
    const approved = resolvedApprovals.filter(a => a.status === 'approved').length;
    return Math.round((approved / total) * 100);
  }
};
