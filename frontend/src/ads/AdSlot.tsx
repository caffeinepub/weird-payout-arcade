import { useEffect, useState } from 'react';
import { getRandomAd, type AdCreative } from './adLibrary';
import { useAdTracking } from './useAdTracking';

interface AdSlotProps {
  placement: 'menu-banner' | 'interstitial' | 'in-game-billboard' | 'results-screen';
  category?: string;
}

export default function AdSlot({ placement, category }: AdSlotProps) {
  const [ad, setAd] = useState<AdCreative | null>(null);
  const { recordImpression } = useAdTracking();

  useEffect(() => {
    const selectedAd = getRandomAd(category);
    setAd(selectedAd);
    recordImpression(placement, selectedAd.id);
  }, [placement, category]);

  if (!ad) return null;

  const sizeClasses = {
    'menu-banner': 'w-64 h-36',
    'interstitial': 'w-full max-w-2xl h-64',
    'in-game-billboard': 'w-full h-48',
    'results-screen': 'w-full max-w-xl h-48',
  };

  return (
    <div className={`${sizeClasses[placement]} rounded-lg overflow-hidden border-2 border-muted/50 bg-muted/20`}>
      <img src={ad.assetPath} alt={ad.altText} className="w-full h-full object-cover" />
    </div>
  );
}
