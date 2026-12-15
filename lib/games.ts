export type Game = {
  slug: string; title: string; genre: string; platform: string; access: string;
  description: string; year: string; size: string; requirements: string[];
  cover: string; screenshots: string[]; featured?: boolean;
};

// Replace these demo entries with games you own, can redistribute, or are
// explicitly authorized to offer as giveaways. Images are remote Unsplash demos.
export const games: Game[] = [
  {
    slug: "neon-drift", title: "Neon Drift", genre: "Racing", platform: "Windows PC",
    access: "Free to download", description: "A fast-paced arcade racing experience through a glowing futuristic city. This sample listing demonstrates the layout; replace it with accurate details for an authorized title.",
    year: "2026", size: "2.4 GB", requirements: ["Windows 10/11 64-bit", "8 GB RAM", "Quad-core CPU", "DirectX 11 compatible GPU"],
    cover: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1400&q=85", screenshots: ["https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&q=85", "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=1200&q=85", "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1200&q=85"], featured: true
  },
  {
    slug: "shadow-protocol", title: "Shadow Protocol", genre: "Action / Adventure", platform: "Windows PC",
    access: "Authorized giveaway", description: "Explore a cinematic action-adventure world in this sample game detail page. Only publish a giveaway when the rights holder has authorized the offer and download.",
    year: "2026", size: "8.1 GB", requirements: ["Windows 10 64-bit", "16 GB RAM", "Six-core CPU", "6 GB VRAM GPU"],
    cover: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=1400&q=85", screenshots: ["https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&q=85", "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1200&q=85", "https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=1200&q=85"]
  },
  {
    slug: "last-outpost", title: "Last Outpost", genre: "Strategy", platform: "Windows PC",
    access: "Free to download", description: "Build, plan and survive in this strategy-game sample. Update the content, screenshots and access terms before publishing.",
    year: "2025", size: "1.8 GB", requirements: ["Windows 10 64-bit", "8 GB RAM", "Dual-core CPU", "2 GB VRAM GPU"],
    cover: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1400&q=85", screenshots: ["https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1200&q=85", "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&q=85", "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&q=85"]
  },
  {
    slug: "pixel-frontier", title: "Pixel Frontier", genre: "Indie / Platformer", platform: "Windows PC",
    access: "Free to download", description: "A colorful indie platformer sample listing for demonstrating categories, cards and detail layouts.",
    year: "2025", size: "950 MB", requirements: ["Windows 10 64-bit", "4 GB RAM", "Dual-core CPU", "Integrated graphics"],
    cover: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1400&q=85", screenshots: ["https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1200&q=85", "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=1200&q=85", "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&q=85"]
  }
];
