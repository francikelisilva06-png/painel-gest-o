// Creative Agent - Generates titles, descriptions, campaign concepts and Midjourney image prompts
export const CreativeAgent = {
  name: 'Creative Agent V5',
  
  generateAdConcept(productName, style = 'streetwear minimal') {
    const titles = [
      `DROP EXCLUSIVO: ${productName.toUpperCase()} - Limited Edition`,
      `Estética Boxy & Conforto Premium: ${productName}`,
      `Seu guarda-roupa streetwear precisa da nova ${productName}`
    ];
    
    const descriptions = [
      `Feita com tecido premium 260 GSM de alta durabilidade, lavagem estonada e caimento boxy perfeito para compor qualquer look urbano.`,
      `Modelagem oversized moderna, costura reforçada de ombro a ombro. O drop mais esperado do ano já está disponível em quantidades limitadas.`
    ];

    const imagePrompt = `High-end streetwear lifestyle photography of model wearing a ${productName}, urban minimalist concrete background, neon rim lights cyan and purple, cinematic lighting, 8k resolution, detailed fabric textures, shot on 35mm lens --ar 4:5 --v 6.0`;

    return {
      title: titles[Math.floor(Math.random() * titles.length)],
      description: descriptions[Math.floor(Math.random() * descriptions.length)],
      imagePrompt
    };
  },

  proposeNewTrendProduct(hashtag, category) {
    const cleanTag = hashtag.replace('#', '');
    const name = `${category} Boxy ${cleanTag.charAt(0).toUpperCase() + cleanTag.slice(1)}`;
    
    return {
      name,
      reasoning: `Item proposto com base no engajamento viral de ${hashtag} no TikTok nas últimas 24h.`,
      cost: 18.00,
      price: 69.90,
      stock: 50
    };
  }
};
