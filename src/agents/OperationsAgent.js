// Operations Agent - Monitors stock runway and prioritizes operational workflows
export const OperationsAgent = {
  name: 'Operations Agent V5',

  detectBottlenecks(products) {
    const alerts = [];
    products.forEach(p => {
      if (p.stock < 15) {
        alerts.push({
          type: 'STOCK_OUT',
          product: p.name,
          priority: p.stock < 8 ? 'CRITICAL' : 'HIGH',
          message: `Ruptura de estoque eminente para o SKU: ${p.name}. Apenas ${p.stock} peças disponíveis.`
        });
      }
    });
    return alerts;
  },

  getPrioritizedChecklist(tasks) {
    // Priority order: Crítica > Alta > Média > Baixa
    const priorityMap = { 'Crítica': 4, 'Alta': 3, 'Média': 2, 'Baixa': 1 };
    return [...tasks].sort((a, b) => {
      if (a.completed !== b.completed) {
        return a.completed ? 1 : -1; // Uncompleted first
      }
      return (priorityMap[b.priority] || 0) - (priorityMap[a.priority] || 0);
    });
  }
};
