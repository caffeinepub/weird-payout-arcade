export interface AdCreative {
  id: string;
  category: string;
  assetPath: string;
  altText: string;
}

export const adLibrary: AdCreative[] = [
  {
    id: 'coke-1',
    category: 'Coke',
    assetPath: '/assets/generated/ad-coke-style.dim_1024x576.png',
    altText: 'Refreshing beverage advertisement',
  },
  {
    id: 'snapple-1',
    category: 'Snapple',
    assetPath: '/assets/generated/ad-snapple-style.dim_1024x576.png',
    altText: 'Fruit drink advertisement',
  },
  {
    id: 'frito-lay-1',
    category: 'Frito-Lay',
    assetPath: '/assets/generated/ad-frito-lay-style.dim_1024x576.png',
    altText: 'Snack food advertisement',
  },
  {
    id: 'sears-1',
    category: 'Sears',
    assetPath: '/assets/generated/ad-sears-style.dim_1024x576.png',
    altText: 'Department store advertisement',
  },
  {
    id: 'macys-1',
    category: 'Macys',
    assetPath: '/assets/generated/ad-macys-style.dim_1024x576.png',
    altText: 'Department store sale advertisement',
  },
  {
    id: 'costco-1',
    category: 'Costco',
    assetPath: '/assets/generated/ad-costco-style.dim_1024x576.png',
    altText: 'Warehouse club advertisement',
  },
  {
    id: 'milton-bradley-1',
    category: 'Milton Bradley',
    assetPath: '/assets/generated/ad-milton-bradley-style.dim_1024x576.png',
    altText: 'Board game advertisement',
  },
  {
    id: 'fisher-price-1',
    category: 'Fisher-Price',
    assetPath: '/assets/generated/ad-fisher-price-style.dim_1024x576.png',
    altText: 'Kids toys advertisement',
  },
  {
    id: 'videogame-1',
    category: 'Video Game Commercials',
    assetPath: '/assets/generated/ad-videogame-commercial-style.dim_1024x576.png',
    altText: 'Video game advertisement',
  },
];

export function getRandomAd(category?: string): AdCreative {
  const filtered = category ? adLibrary.filter((ad) => ad.category === category) : adLibrary;
  return filtered[Math.floor(Math.random() * filtered.length)] || adLibrary[0];
}

export function getAdCategories(): string[] {
  return Array.from(new Set(adLibrary.map((ad) => ad.category)));
}
