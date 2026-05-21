import { shopeeService } from './shopeeService';
import { tiktokService } from './tiktokService';

export const syncService = {
  syncAll() {
    const shopee1 = shopeeService.triggerSync('Shopee Conta 1');
    const shopee2 = shopeeService.triggerSync('Shopee Conta 2');
    const shopee3 = shopeeService.triggerSync('Shopee Conta 3');
    const tiktok = tiktokService.triggerSync();

    return {
      shopee1,
      shopee2,
      shopee3,
      tiktok,
      timestamp: new Date().toLocaleTimeString()
    };
  },

  generateSimulatedOrder(products) {
    if (!products || products.length === 0) return null;
    const randomProduct = products[Math.floor(Math.random() * products.length)];
    const cities = [
      'São Paulo - SP', 'Rio de Janeiro - RJ', 'Belo Horizonte - MG', 
      'Curitiba - PR', 'Porto Alegre - RS', 'Brasília - DF', 
      'Salvador - BA', 'Fortaleza - CE', 'Recife - PE', 'Goiânia - GO'
    ];
    const channels = ['Shopee Conta 1', 'Shopee Conta 2', 'Shopee Conta 3', 'TikTok Shop'];
    
    return {
      product: randomProduct.name,
      price: randomProduct.price,
      channel: channels[Math.floor(Math.random() * channels.length)],
      city: cities[Math.floor(Math.random() * cities.length)]
    };
  }
};
