export interface ACoinPackage {
  id: string;
  name: string;
  description: string;
  price: number;
  aCoins: number;
  boost: {
    multiplier: number;
    duration: string;
  };
  featured?: boolean;
}

export const aCoinPackages: ACoinPackage[] = [
  {
    id: 'small',
    name: 'Starter Pack',
    description: 'Perfect for trying out boosts',
    price: 4.99,
    aCoins: 500,
    boost: {
      multiplier: 1.5,
      duration: '24 hours',
    },
  },
  {
    id: 'medium',
    name: 'Power Pack',
    description: 'Great value for regular players',
    price: 9.99,
    aCoins: 1200,
    boost: {
      multiplier: 2.0,
      duration: '7 days',
    },
    featured: true,
  },
  {
    id: 'large',
    name: 'Ultimate Pack',
    description: 'Maximum boost for serious players',
    price: 19.99,
    aCoins: 3000,
    boost: {
      multiplier: 3.0,
      duration: '30 days',
    },
  },
];
