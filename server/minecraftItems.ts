// Lista de itens válidos do Minecraft 1.21.4
// Armaduras e ferramentas encantadas de todos os minérios

export interface MinecraftItem {
  id: string;
  name: string;
  rarity: "common" | "rare" | "epic" | "legendary";
  minAmount: number;
  maxAmount: number;
  enchantments?: string; // NBT para encantamentos
}

// Itens organizados por raridade - Armaduras e Ferramentas Encantadas
export const MINECRAFT_ITEMS: MinecraftItem[] = [
  // ===== COMMON - Couro e Madeira Encantados (baixos encantamentos) =====
  // Armadura de Couro com Proteção I
  { id: "leather_helmet", name: "Capacete de Couro (Proteção I)", rarity: "common", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:protection,lvl:1}]}" },
  { id: "leather_chestplate", name: "Peitoral de Couro (Proteção I)", rarity: "common", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:protection,lvl:1}]}" },
  { id: "leather_leggings", name: "Calças de Couro (Proteção I)", rarity: "common", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:protection,lvl:1}]}" },
  { id: "leather_boots", name: "Botas de Couro (Proteção I)", rarity: "common", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:protection,lvl:1}]}" },
  
  // Ferramentas de Madeira com Eficiência I
  { id: "wooden_sword", name: "Espada de Madeira (Afiação I)", rarity: "common", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:sharpness,lvl:1}]}" },
  { id: "wooden_pickaxe", name: "Picareta de Madeira (Eficiência I)", rarity: "common", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:efficiency,lvl:1}]}" },
  { id: "wooden_axe", name: "Machado de Madeira (Eficiência I)", rarity: "common", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:efficiency,lvl:1}]}" },
  { id: "wooden_shovel", name: "Pá de Madeira (Eficiência I)", rarity: "common", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:efficiency,lvl:1}]}" },
  { id: "wooden_hoe", name: "Enxada de Madeira (Fortuna I)", rarity: "common", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:fortune,lvl:1}]}" },
  
  // Ferramentas de Pedra com Eficiência I
  { id: "stone_sword", name: "Espada de Pedra (Afiação I)", rarity: "common", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:sharpness,lvl:1}]}" },
  { id: "stone_pickaxe", name: "Picareta de Pedra (Eficiência I)", rarity: "common", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:efficiency,lvl:1}]}" },
  { id: "stone_axe", name: "Machado de Pedra (Eficiência I)", rarity: "common", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:efficiency,lvl:1}]}" },
  { id: "stone_shovel", name: "Pá de Pedra (Eficiência I)", rarity: "common", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:efficiency,lvl:1}]}" },
  { id: "stone_hoe", name: "Enxada de Pedra (Fortuna I)", rarity: "common", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:fortune,lvl:1}]}" },
  
  // Arco e Besta básicos
  { id: "bow", name: "Arco (Força I)", rarity: "common", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:power,lvl:1}]}" },
  { id: "crossbow", name: "Besta (Recarga Rápida I)", rarity: "common", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:quick_charge,lvl:1}]}" },
  
  // ===== RARE - Ferro e Ouro Encantados (encantamentos médios) =====
  // Armadura de Ferro com Proteção II
  { id: "iron_helmet", name: "Capacete de Ferro (Proteção II)", rarity: "rare", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:protection,lvl:2}]}" },
  { id: "iron_chestplate", name: "Peitoral de Ferro (Proteção II)", rarity: "rare", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:protection,lvl:2}]}" },
  { id: "iron_leggings", name: "Calças de Ferro (Proteção II)", rarity: "rare", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:protection,lvl:2}]}" },
  { id: "iron_boots", name: "Botas de Ferro (Proteção II, Passo Leve II)", rarity: "rare", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:protection,lvl:2},{id:feather_falling,lvl:2}]}" },
  
  // Ferramentas de Ferro com Eficiência II
  { id: "iron_sword", name: "Espada de Ferro (Afiação II)", rarity: "rare", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:sharpness,lvl:2}]}" },
  { id: "iron_pickaxe", name: "Picareta de Ferro (Eficiência II, Fortuna I)", rarity: "rare", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:efficiency,lvl:2},{id:fortune,lvl:1}]}" },
  { id: "iron_axe", name: "Machado de Ferro (Eficiência II)", rarity: "rare", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:efficiency,lvl:2}]}" },
  { id: "iron_shovel", name: "Pá de Ferro (Eficiência II)", rarity: "rare", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:efficiency,lvl:2}]}" },
  { id: "iron_hoe", name: "Enxada de Ferro (Fortuna II)", rarity: "rare", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:fortune,lvl:2}]}" },
  
  // Armadura de Ouro com Proteção II e bônus
  { id: "golden_helmet", name: "Capacete de Ouro (Proteção II, Respiração I)", rarity: "rare", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:protection,lvl:2},{id:respiration,lvl:1}]}" },
  { id: "golden_chestplate", name: "Peitoral de Ouro (Proteção II)", rarity: "rare", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:protection,lvl:2}]}" },
  { id: "golden_leggings", name: "Calças de Ouro (Proteção II)", rarity: "rare", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:protection,lvl:2}]}" },
  { id: "golden_boots", name: "Botas de Ouro (Proteção II, Passo Leve II)", rarity: "rare", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:protection,lvl:2},{id:feather_falling,lvl:2}]}" },
  
  // Ferramentas de Ouro com Eficiência III (ouro é mais rápido)
  { id: "golden_sword", name: "Espada de Ouro (Afiação III)", rarity: "rare", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:sharpness,lvl:3}]}" },
  { id: "golden_pickaxe", name: "Picareta de Ouro (Eficiência III)", rarity: "rare", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:efficiency,lvl:3}]}" },
  { id: "golden_axe", name: "Machado de Ouro (Eficiência III)", rarity: "rare", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:efficiency,lvl:3}]}" },
  { id: "golden_shovel", name: "Pá de Ouro (Eficiência III)", rarity: "rare", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:efficiency,lvl:3}]}" },
  { id: "golden_hoe", name: "Enxada de Ouro (Fortuna II)", rarity: "rare", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:fortune,lvl:2}]}" },
  
  // Armadura de Malha (Chainmail) com Proteção II
  { id: "chainmail_helmet", name: "Capacete de Malha (Proteção II)", rarity: "rare", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:protection,lvl:2}]}" },
  { id: "chainmail_chestplate", name: "Peitoral de Malha (Proteção II)", rarity: "rare", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:protection,lvl:2}]}" },
  { id: "chainmail_leggings", name: "Calças de Malha (Proteção II)", rarity: "rare", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:protection,lvl:2}]}" },
  { id: "chainmail_boots", name: "Botas de Malha (Proteção II)", rarity: "rare", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:protection,lvl:2}]}" },
  
  // Arco e Besta médios
  { id: "bow", name: "Arco (Força II, Infinidade)", rarity: "rare", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:power,lvl:2},{id:infinity,lvl:1}]}" },
  { id: "crossbow", name: "Besta (Recarga Rápida II, Perfuração I)", rarity: "rare", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:quick_charge,lvl:2},{id:piercing,lvl:1}]}" },
  { id: "shield", name: "Escudo (Remendo)", rarity: "rare", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:mending,lvl:1}]}" },
  { id: "fishing_rod", name: "Vara de Pescar (Sorte do Mar II, Isca II)", rarity: "rare", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:luck_of_the_sea,lvl:2},{id:lure,lvl:2}]}" },
  
  // ===== EPIC - Diamante Encantado (encantamentos altos) =====
  // Armadura de Diamante com Proteção III e bônus
  { id: "diamond_helmet", name: "Capacete de Diamante (Proteção III, Respiração II)", rarity: "epic", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:protection,lvl:3},{id:respiration,lvl:2},{id:aqua_affinity,lvl:1}]}" },
  { id: "diamond_chestplate", name: "Peitoral de Diamante (Proteção III, Remendo)", rarity: "epic", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:protection,lvl:3},{id:mending,lvl:1}]}" },
  { id: "diamond_leggings", name: "Calças de Diamante (Proteção III, Remendo)", rarity: "epic", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:protection,lvl:3},{id:mending,lvl:1}]}" },
  { id: "diamond_boots", name: "Botas de Diamante (Proteção III, Passo Leve III, Passos Gélidos)", rarity: "epic", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:protection,lvl:3},{id:feather_falling,lvl:3},{id:frost_walker,lvl:2}]}" },
  
  // Ferramentas de Diamante com Eficiência IV
  { id: "diamond_sword", name: "Espada de Diamante (Afiação IV, Aspecto Flamejante II)", rarity: "epic", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:sharpness,lvl:4},{id:fire_aspect,lvl:2}]}" },
  { id: "diamond_pickaxe", name: "Picareta de Diamante (Eficiência IV, Fortuna III)", rarity: "epic", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:efficiency,lvl:4},{id:fortune,lvl:3}]}" },
  { id: "diamond_axe", name: "Machado de Diamante (Eficiência IV, Afiação III)", rarity: "epic", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:efficiency,lvl:4},{id:sharpness,lvl:3}]}" },
  { id: "diamond_shovel", name: "Pá de Diamante (Eficiência IV, Toque Suave)", rarity: "epic", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:efficiency,lvl:4},{id:silk_touch,lvl:1}]}" },
  { id: "diamond_hoe", name: "Enxada de Diamante (Fortuna III, Remendo)", rarity: "epic", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:fortune,lvl:3},{id:mending,lvl:1}]}" },
  
  // Arco e Besta épicos
  { id: "bow", name: "Arco (Força IV, Infinidade, Chama)", rarity: "epic", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:power,lvl:4},{id:infinity,lvl:1},{id:flame,lvl:1}]}" },
  { id: "crossbow", name: "Besta (Recarga Rápida III, Tiro Múltiplo)", rarity: "epic", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:quick_charge,lvl:3},{id:multishot,lvl:1}]}" },
  { id: "trident", name: "Tridente (Lealdade III, Impalação IV)", rarity: "epic", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:loyalty,lvl:3},{id:impaling,lvl:4}]}" },
  { id: "fishing_rod", name: "Vara de Pescar (Sorte do Mar III, Isca III, Remendo)", rarity: "epic", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:luck_of_the_sea,lvl:3},{id:lure,lvl:3},{id:mending,lvl:1}]}" },
  
  // Armaduras especiais épicas
  { id: "diamond_helmet", name: "Capacete de Diamante (Proteção contra Fogo III)", rarity: "epic", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:fire_protection,lvl:3},{id:respiration,lvl:3}]}" },
  { id: "diamond_chestplate", name: "Peitoral de Diamante (Proteção contra Projéteis III)", rarity: "epic", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:projectile_protection,lvl:3},{id:mending,lvl:1}]}" },
  { id: "diamond_leggings", name: "Calças de Diamante (Proteção contra Explosão III)", rarity: "epic", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:blast_protection,lvl:3},{id:mending,lvl:1}]}" },
  { id: "diamond_boots", name: "Botas de Diamante (Proteção III, Profundidade III)", rarity: "epic", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:protection,lvl:3},{id:depth_strider,lvl:3}]}" },
  
  // ===== LEGENDARY - Netherita Encantada (encantamentos máximos) =====
  // Armadura de Netherita com Proteção IV e todos os bônus
  { id: "netherite_helmet", name: "Capacete de Netherita (Proteção IV, Respiração III, Afinidade Aquática)", rarity: "legendary", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:protection,lvl:4},{id:respiration,lvl:3},{id:aqua_affinity,lvl:1},{id:mending,lvl:1},{id:unbreaking,lvl:3}]}" },
  { id: "netherite_chestplate", name: "Peitoral de Netherita (Proteção IV, Remendo, Inquebrável III)", rarity: "legendary", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:protection,lvl:4},{id:mending,lvl:1},{id:unbreaking,lvl:3}]}" },
  { id: "netherite_leggings", name: "Calças de Netherita (Proteção IV, Remendo, Inquebrável III)", rarity: "legendary", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:protection,lvl:4},{id:mending,lvl:1},{id:unbreaking,lvl:3},{id:swift_sneak,lvl:3}]}" },
  { id: "netherite_boots", name: "Botas de Netherita (Proteção IV, Passo Leve IV, Passos Gélidos II)", rarity: "legendary", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:protection,lvl:4},{id:feather_falling,lvl:4},{id:frost_walker,lvl:2},{id:mending,lvl:1},{id:unbreaking,lvl:3}]}" },
  
  // Ferramentas de Netherita com Eficiência V
  { id: "netherite_sword", name: "Espada de Netherita (Afiação V, Aspecto Flamejante II, Remendo)", rarity: "legendary", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:sharpness,lvl:5},{id:fire_aspect,lvl:2},{id:looting,lvl:3},{id:mending,lvl:1},{id:unbreaking,lvl:3}]}" },
  { id: "netherite_pickaxe", name: "Picareta de Netherita (Eficiência V, Fortuna III, Remendo)", rarity: "legendary", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:efficiency,lvl:5},{id:fortune,lvl:3},{id:mending,lvl:1},{id:unbreaking,lvl:3}]}" },
  { id: "netherite_axe", name: "Machado de Netherita (Eficiência V, Afiação V, Remendo)", rarity: "legendary", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:efficiency,lvl:5},{id:sharpness,lvl:5},{id:mending,lvl:1},{id:unbreaking,lvl:3}]}" },
  { id: "netherite_shovel", name: "Pá de Netherita (Eficiência V, Toque Suave, Remendo)", rarity: "legendary", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:efficiency,lvl:5},{id:silk_touch,lvl:1},{id:mending,lvl:1},{id:unbreaking,lvl:3}]}" },
  { id: "netherite_hoe", name: "Enxada de Netherita (Fortuna III, Remendo, Inquebrável III)", rarity: "legendary", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:fortune,lvl:3},{id:mending,lvl:1},{id:unbreaking,lvl:3}]}" },
  
  // Armas especiais lendárias
  { id: "bow", name: "Arco (Força V, Infinidade, Chama, Repulsão II)", rarity: "legendary", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:power,lvl:5},{id:infinity,lvl:1},{id:flame,lvl:1},{id:punch,lvl:2},{id:unbreaking,lvl:3}]}" },
  { id: "crossbow", name: "Besta (Recarga Rápida III, Tiro Múltiplo, Remendo)", rarity: "legendary", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:quick_charge,lvl:3},{id:multishot,lvl:1},{id:mending,lvl:1},{id:unbreaking,lvl:3}]}" },
  { id: "trident", name: "Tridente (Lealdade III, Impalação V, Conductividade, Remendo)", rarity: "legendary", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:loyalty,lvl:3},{id:impaling,lvl:5},{id:channeling,lvl:1},{id:mending,lvl:1},{id:unbreaking,lvl:3}]}" },
  { id: "trident", name: "Tridente (Correnteza III, Impalação V, Remendo)", rarity: "legendary", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:riptide,lvl:3},{id:impaling,lvl:5},{id:mending,lvl:1},{id:unbreaking,lvl:3}]}" },
  { id: "mace", name: "Maça (Densidade V, Rajada de Vento III, Remendo)", rarity: "legendary", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:density,lvl:5},{id:wind_burst,lvl:3},{id:mending,lvl:1},{id:unbreaking,lvl:3}]}" },
  
  // Armaduras especiais lendárias
  { id: "netherite_helmet", name: "Capacete de Netherita (Proteção contra Fogo IV, Visão Noturna)", rarity: "legendary", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:fire_protection,lvl:4},{id:respiration,lvl:3},{id:aqua_affinity,lvl:1},{id:mending,lvl:1},{id:unbreaking,lvl:3}]}" },
  { id: "netherite_chestplate", name: "Peitoral de Netherita (Proteção contra Projéteis IV, Espinhos III)", rarity: "legendary", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:projectile_protection,lvl:4},{id:thorns,lvl:3},{id:mending,lvl:1},{id:unbreaking,lvl:3}]}" },
  { id: "netherite_leggings", name: "Calças de Netherita (Proteção contra Explosão IV, Furtividade III)", rarity: "legendary", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:blast_protection,lvl:4},{id:swift_sneak,lvl:3},{id:mending,lvl:1},{id:unbreaking,lvl:3}]}" },
  { id: "netherite_boots", name: "Botas de Netherita (Proteção IV, Profundidade III, Alma Veloz III)", rarity: "legendary", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:protection,lvl:4},{id:depth_strider,lvl:3},{id:soul_speed,lvl:3},{id:mending,lvl:1},{id:unbreaking,lvl:3}]}" },
  
  // Picaretas especiais lendárias
  { id: "netherite_pickaxe", name: "Picareta de Netherita (Eficiência V, Toque Suave, Remendo)", rarity: "legendary", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:efficiency,lvl:5},{id:silk_touch,lvl:1},{id:mending,lvl:1},{id:unbreaking,lvl:3}]}" },
  
  // Élitros encantados
  { id: "elytra", name: "Élitros (Remendo, Inquebrável III)", rarity: "legendary", minAmount: 1, maxAmount: 1, enchantments: "{Enchantments:[{id:mending,lvl:1},{id:unbreaking,lvl:3}]}" },
];

// Função para gerar item aleatório baseado na raridade
export function getRandomItem(rarity?: "common" | "rare" | "epic" | "legendary"): {
  item: MinecraftItem;
  amount: number;
  command: string;
} {
  let items: MinecraftItem[];
  
  if (rarity) {
    items = MINECRAFT_ITEMS.filter(i => i.rarity === rarity);
  } else {
    // Seleção ponderada por raridade
    const weights = { common: 50, rare: 30, epic: 15, legendary: 5 };
    const totalWeight = Object.values(weights).reduce((a, b) => a + b, 0);
    const random = Math.random() * totalWeight;
    
    let cumulative = 0;
    let selectedRarity: "common" | "rare" | "epic" | "legendary" = "common";
    
    for (const [r, weight] of Object.entries(weights)) {
      cumulative += weight;
      if (random < cumulative) {
        selectedRarity = r as typeof selectedRarity;
        break;
      }
    }
    
    items = MINECRAFT_ITEMS.filter(i => i.rarity === selectedRarity);
  }
  
  const item = items[Math.floor(Math.random() * items.length)];
  const amount = Math.floor(Math.random() * (item.maxAmount - item.minAmount + 1)) + item.minAmount;
  
  // Gera comando com encantamentos se existirem
  let command: string;
  if (item.enchantments) {
    command = `give %player% ${item.id}${item.enchantments} ${amount}`;
  } else {
    command = `give %player% ${item.id} ${amount}`;
  }
  
  return { item, amount, command };
}

// Função para gerar código aleatório
export function generateRandomCode(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let code = "";
  for (let i = 0; i < 8; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}
