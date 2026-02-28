import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DollarSign, Coins, Zap, TrendingUp } from 'lucide-react';
import { usePayoutState } from '../state/usePayoutState';
import { useBoostState } from '../state/useBoostState';
import { useAdTracking } from '../ads/useAdTracking';

export default function HudBar() {
  const { balance } = usePayoutState();
  const { aCoinBalance, activeBoost } = useBoostState();
  const { totalRevenue } = useAdTracking();

  return (
    <Card className="mb-4 border-2 border-primary/50 bg-card/95 backdrop-blur">
      <div className="p-4 flex flex-wrap items-center justify-between gap-4">
        {/* Payout balance */}
        <div className="flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-primary" />
          <div>
            <p className="text-xs text-muted-foreground">Payout Balance</p>
            <p className="text-2xl font-bold text-primary">${balance}</p>
          </div>
        </div>

        {/* A-Coins */}
        <div className="flex items-center gap-2">
          <Coins className="w-5 h-5 text-chart-4" />
          <div>
            <p className="text-xs text-muted-foreground">A-Coins</p>
            <p className="text-2xl font-bold text-chart-4">{aCoinBalance}</p>
          </div>
        </div>

        {/* Ad revenue */}
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-chart-2" />
          <div>
            <p className="text-xs text-muted-foreground">Ad Revenue (Simulated)</p>
            <p className="text-2xl font-bold text-chart-2">${totalRevenue.toFixed(2)}</p>
          </div>
        </div>

        {/* Active boost */}
        {activeBoost && (
          <Badge variant="default" className="text-base px-4 py-2">
            <Zap className="w-4 h-4 mr-2" />
            {activeBoost.boost.multiplier}x Boost
          </Badge>
        )}
      </div>
    </Card>
  );
}
