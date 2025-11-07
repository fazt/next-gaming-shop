import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const products = [
  // CONSOLES
  {
    name: 'PlayStation 5 Digital Edition',
    description: 'All-digital PS5 console with 825GB SSD, supports 4K gaming at 120fps with ray tracing',
    price: 399.99,
    imageUrl: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400',
    category: 'Consoles',
    stock: 15,
  },
  {
    name: 'PlayStation 5 Standard',
    description: 'Next-gen gaming console with Ultra HD Blu-ray disc drive and stunning graphics',
    price: 499.99,
    imageUrl: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400',
    category: 'Consoles',
    stock: 12,
  },
  {
    name: 'Xbox Series X',
    description: 'Most powerful Xbox ever with 12 teraflops, 4K gaming and quick resume',
    price: 499.99,
    imageUrl: 'https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=400',
    category: 'Consoles',
    stock: 18,
  },
  {
    name: 'Xbox Series S',
    description: 'Compact all-digital console with 1440p gaming and Game Pass',
    price: 299.99,
    imageUrl: 'https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=400',
    category: 'Consoles',
    stock: 25,
  },
  {
    name: 'Nintendo Switch OLED',
    description: 'Hybrid console with vibrant 7-inch OLED screen and enhanced audio',
    price: 349.99,
    imageUrl: 'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=400',
    category: 'Consoles',
    stock: 30,
  },
  {
    name: 'Nintendo Switch Lite',
    description: 'Compact, lightweight dedicated handheld gaming device',
    price: 199.99,
    imageUrl: 'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=400',
    category: 'Consoles',
    stock: 40,
  },
  {
    name: 'Steam Deck 512GB',
    description: 'Powerful handheld PC gaming device with anti-glare etched glass',
    price: 649.99,
    imageUrl: 'https://images.unsplash.com/photo-1625805866449-3589fe3f6d40?w=400',
    category: 'Consoles',
    stock: 8,
  },

  // PLAYSTATION GAMES
  {
    name: 'God of War Ragnarök',
    description: 'Epic Norse mythology adventure with Kratos and Atreus exploring the Nine Realms',
    price: 69.99,
    imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400',
    category: 'PlayStation Games',
    stock: 50,
  },
  {
    name: 'The Last of Us Part I',
    description: 'Rebuilt from the ground up with stunning visuals and modernized gameplay',
    price: 69.99,
    imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400',
    category: 'PlayStation Games',
    stock: 45,
  },
  {
    name: 'Spider-Man: Miles Morales',
    description: 'Experience the rise of Miles Morales as he masters new powers',
    price: 49.99,
    imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400',
    category: 'PlayStation Games',
    stock: 60,
  },
  {
    name: 'Horizon Forbidden West',
    description: 'Explore a stunning post-apocalyptic America filled with machines',
    price: 59.99,
    imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400',
    category: 'PlayStation Games',
    stock: 55,
  },
  {
    name: 'Gran Turismo 7',
    description: 'The Real Driving Simulator returns with stunning graphics and physics',
    price: 59.99,
    imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400',
    category: 'PlayStation Games',
    stock: 40,
  },
  {
    name: 'Ratchet & Clank: Rift Apart',
    description: 'Dimensional adventure with instant world-switching using PS5 SSD',
    price: 59.99,
    imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400',
    category: 'PlayStation Games',
    stock: 35,
  },

  // XBOX GAMES
  {
    name: 'Starfield',
    description: 'Bethesda\'s epic space exploration RPG with 1000+ planets to discover',
    price: 69.99,
    imageUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400',
    category: 'Xbox Games',
    stock: 50,
  },
  {
    name: 'Forza Horizon 5',
    description: 'Open world racing in vibrant Mexico with hundreds of cars',
    price: 59.99,
    imageUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400',
    category: 'Xbox Games',
    stock: 45,
  },
  {
    name: 'Halo Infinite',
    description: 'Master Chief returns in the most ambitious Halo campaign ever',
    price: 49.99,
    imageUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400',
    category: 'Xbox Games',
    stock: 40,
  },
  {
    name: 'Microsoft Flight Simulator',
    description: 'Ultra-realistic flight simulation of the entire planet',
    price: 59.99,
    imageUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400',
    category: 'Xbox Games',
    stock: 30,
  },

  // NINTENDO SWITCH GAMES
  {
    name: 'The Legend of Zelda: Tears of the Kingdom',
    description: 'Epic adventure through Hyrule\'s skies and depths',
    price: 69.99,
    imageUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400',
    category: 'Nintendo Games',
    stock: 80,
  },
  {
    name: 'Super Mario Bros. Wonder',
    description: 'Innovative 2D Mario adventure with wonder-filled surprises',
    price: 59.99,
    imageUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400',
    category: 'Nintendo Games',
    stock: 70,
  },
  {
    name: 'Pokémon Scarlet',
    description: 'Open world Pokémon adventure in the Paldea region',
    price: 59.99,
    imageUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400',
    category: 'Nintendo Games',
    stock: 60,
  },
  {
    name: 'Pokémon Violet',
    description: 'Explore Paldea with different Pokémon and professors',
    price: 59.99,
    imageUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400',
    category: 'Nintendo Games',
    stock: 60,
  },
  {
    name: 'Mario Kart 8 Deluxe',
    description: 'Ultimate racing game with all DLC tracks and characters',
    price: 59.99,
    imageUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400',
    category: 'Nintendo Games',
    stock: 100,
  },
  {
    name: 'Animal Crossing: New Horizons',
    description: 'Create your island paradise and relax with friends',
    price: 59.99,
    imageUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400',
    category: 'Nintendo Games',
    stock: 75,
  },
  {
    name: 'Splatoon 3',
    description: 'Colorful 4v4 ink-based shooter with new weapons and modes',
    price: 59.99,
    imageUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400',
    category: 'Nintendo Games',
    stock: 50,
  },

  // PC GAMES
  {
    name: 'Baldur\'s Gate 3',
    description: 'Epic D&D RPG with incredible freedom and storytelling',
    price: 59.99,
    imageUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400',
    category: 'PC Games',
    stock: 999,
  },
  {
    name: 'Cyberpunk 2077',
    description: 'Open-world action-adventure in dystopian Night City',
    price: 49.99,
    imageUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400',
    category: 'PC Games',
    stock: 999,
  },
  {
    name: 'Elden Ring',
    description: 'FromSoftware\'s masterpiece open-world fantasy RPG',
    price: 59.99,
    imageUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400',
    category: 'PC Games',
    stock: 999,
  },

  // CONTROLLERS
  {
    name: 'DualSense Wireless Controller',
    description: 'PS5 controller with haptic feedback and adaptive triggers',
    price: 69.99,
    imageUrl: 'https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=400',
    category: 'Controllers',
    stock: 80,
  },
  {
    name: 'DualSense Edge',
    description: 'Pro controller with replaceable stick modules and back buttons',
    price: 199.99,
    imageUrl: 'https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=400',
    category: 'Controllers',
    stock: 25,
  },
  {
    name: 'Xbox Wireless Controller',
    description: 'Ergonomic controller with textured grip and Bluetooth',
    price: 59.99,
    imageUrl: 'https://images.unsplash.com/photo-1585504198199-20277593b94f?w=400',
    category: 'Controllers',
    stock: 90,
  },
  {
    name: 'Xbox Elite Wireless Controller Series 2',
    description: 'Professional-grade controller with adjustable tension thumbsticks',
    price: 179.99,
    imageUrl: 'https://images.unsplash.com/photo-1585504198199-20277593b94f?w=400',
    category: 'Controllers',
    stock: 30,
  },
  {
    name: 'Nintendo Switch Pro Controller',
    description: 'Premium controller with motion controls and HD rumble',
    price: 69.99,
    imageUrl: 'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=400',
    category: 'Controllers',
    stock: 60,
  },

  // HEADSETS
  {
    name: 'PlayStation Pulse 3D Wireless Headset',
    description: 'Official PS5 headset with 3D audio support',
    price: 99.99,
    imageUrl: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400',
    category: 'Headsets',
    stock: 50,
  },
  {
    name: 'SteelSeries Arctis Nova Pro',
    description: 'Premium gaming headset with active noise cancellation',
    price: 349.99,
    imageUrl: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400',
    category: 'Headsets',
    stock: 20,
  },
  {
    name: 'HyperX Cloud II',
    description: 'Comfortable gaming headset with 7.1 surround sound',
    price: 99.99,
    imageUrl: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400',
    category: 'Headsets',
    stock: 70,
  },
  {
    name: 'Razer BlackShark V2 Pro',
    description: 'Wireless esports headset with THX Spatial Audio',
    price: 179.99,
    imageUrl: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400',
    category: 'Headsets',
    stock: 40,
  },
  {
    name: 'Logitech G Pro X Wireless',
    description: 'Lightspeed wireless headset with Blue VO!CE mic',
    price: 199.99,
    imageUrl: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400',
    category: 'Headsets',
    stock: 35,
  },

  // VR & ACCESSORIES
  {
    name: 'PlayStation VR2',
    description: 'Next-gen VR with 4K HDR, 110° field of view and eye tracking',
    price: 549.99,
    imageUrl: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=400',
    category: 'VR & Accessories',
    stock: 15,
  },
  {
    name: 'Meta Quest 3',
    description: 'Standalone VR headset with mixed reality capabilities',
    price: 499.99,
    imageUrl: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=400',
    category: 'VR & Accessories',
    stock: 25,
  },

  // SUBSCRIPTIONS
  {
    name: 'Xbox Game Pass Ultimate 12 Months',
    description: 'Access to 100+ games, Xbox Live Gold, and EA Play',
    price: 179.99,
    imageUrl: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=400',
    category: 'Subscriptions',
    stock: 999,
  },
  {
    name: 'PlayStation Plus Premium 12 Months',
    description: 'Game catalog, online multiplayer, and classic games',
    price: 159.99,
    imageUrl: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=400',
    category: 'Subscriptions',
    stock: 999,
  },
  {
    name: 'Nintendo Switch Online 12 Months',
    description: 'Online multiplayer and classic NES/SNES games',
    price: 19.99,
    imageUrl: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=400',
    category: 'Subscriptions',
    stock: 999,
  },

  // STORAGE
  {
    name: 'Seagate Game Drive 2TB',
    description: 'External storage for Xbox Series X/S',
    price: 89.99,
    imageUrl: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400',
    category: 'Storage',
    stock: 50,
  },
  {
    name: 'Samsung 980 Pro 1TB SSD',
    description: 'Ultra-fast NVMe SSD for PS5 expansion',
    price: 129.99,
    imageUrl: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400',
    category: 'Storage',
    stock: 40,
  },
  {
    name: 'WD_BLACK SN850X 2TB',
    description: 'High-performance PCIe Gen4 SSD for gaming',
    price: 199.99,
    imageUrl: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400',
    category: 'Storage',
    stock: 35,
  },

  // STREAMING
  {
    name: 'Elgato HD60 S+',
    description: 'Capture card for streaming and recording gameplay',
    price: 199.99,
    imageUrl: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=400',
    category: 'Streaming',
    stock: 30,
  },
  {
    name: 'Razer Kiyo Pro',
    description: 'High-performance webcam with adaptive light sensor',
    price: 199.99,
    imageUrl: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=400',
    category: 'Streaming',
    stock: 25,
  },
];

async function seedProducts() {
  console.log('\n🌱 Seeding products...\n');

  try {
    // Check if there are any orders
    const orderCount = await prisma.order.count();
    
    if (orderCount > 0) {
      console.log(`⚠️  Found ${orderCount} existing order(s).`);
      console.log('🔄 Will update/create products without deleting existing ones.\n');
      
      // Update or create products
      let created = 0;
      let updated = 0;
      
      for (const product of products) {
        const existing = await prisma.product.findFirst({
          where: { name: product.name }
        });
        
        if (existing) {
          await prisma.product.update({
            where: { id: existing.id },
            data: product
          });
          updated++;
          console.log(`🔄 [${created + updated}/${products.length}] Updated: ${product.name}`);
        } else {
          await prisma.product.create({ data: product });
          created++;
          console.log(`✅ [${created + updated}/${products.length}] Created: ${product.name}`);
        }
      }
      
      console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      console.log(`🎉 Successfully processed ${created + updated} products!`);
      console.log(`   Created: ${created}`);
      console.log(`   Updated: ${updated}`);
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    } else {
      // No orders, safe to delete and recreate
      await prisma.product.deleteMany({});
      console.log('🗑️  Cleared existing products\n');

      // Create products
      let created = 0;
      for (const product of products) {
        await prisma.product.create({ data: product });
        created++;
        console.log(`✅ [${created}/${products.length}] Created: ${product.name}`);
      }

      console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      console.log(`🎉 Successfully created ${created} products!`);
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    }

  } catch (error: any) {
    console.error('❌ Error seeding products:', error.message);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

seedProducts();

