import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Coins, Zap, TrendingUp } from 'lucide-react';
import { aCoinPackages } from './aCoinPackages';
import { useBoostState } from '../state/useBoostState';
import { toast } from 'sonner';

export default function ShopView() {
  const navigate = useNavigate();
  const { aCoinBalance, activeBoost, purchasePackage } = useBoostState();

  const handlePurchase = (packageId: string) => {
    const pkg = aCoinPackages.find((p) => p.id === packageId);
    if (!pkg) return;

    purchasePackage(pkg);
    toast.success(`Purchased ${pkg.name}! Boost activated: ${pkg.boost.multiplier}x payout`);
  };

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        <Button variant="ghost" size="sm" onClick={() => navigate({ to: '/' })}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Menu
        </Button>

        {/* Header */}
        <Card className="border-2 border-chart-4/50">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <Coins className="w-16 h-16 text-chart-4" />
            </div>
            <CardTitle className="text-4xl">A-Coins Shop</CardTitle>
            <CardDescription>Purchase boost packages to increase your payouts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center p-4 bg-chart-4/20 rounded-lg">
              <p className="text-sm text-muted-foreground">Your A-Coin Balance</p>
              <p className="text-4xl font-bold text-chart-4">{aCoinBalance}</p>
            </div>
          </CardContent>
        </Card>

        {/* Active boost */}
        {activeBoost && (
          <Card className="border-2 border-primary/50 bg-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-primary" />
                Active Boost
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">{activeBoost.name}</p>
                  <p className="text-sm text-muted-foreground">{activeBoost.boost.multiplier}x payout multiplier</p>
                </div>
                <Badge variant="default" className="text-lg px-4 py-2">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  {activeBoost.boost.multiplier}x
                </Badge>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Packages */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {aCoinPackages.map((pkg) => (
            <Card
              key={pkg.id}
              className={`border-2 transition-all hover:scale-105 ${
                pkg.featured ? 'border-primary/50 bg-primary/5' : 'border-muted/50'
              }`}
            >
              <CardHeader>
                {pkg.featured && (
                  <Badge className="w-fit mb-2" variant="default">
                    Best Value
                  </Badge>
                )}
                <CardTitle className="text-2xl">{pkg.name}</CardTitle>
                <CardDescription>{pkg.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">A-Coins</span>
                    <span className="font-bold text-chart-4">{pkg.aCoins}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Payout Boost</span>
                    <span className="font-bold text-primary">{pkg.boost.multiplier}x</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Duration</span>
                    <span className="font-bold">{pkg.boost.duration}</span>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <p className="text-3xl font-bold text-center mb-4">${pkg.price}</p>
                  <Button
                    className="w-full"
                    size="lg"
                    onClick={() => handlePurchase(pkg.id)}
                    disabled={activeBoost?.id === pkg.id}
                  >
                    {activeBoost?.id === pkg.id ? 'Active' : 'Purchase'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Disclaimer */}
        <p className="text-center text-xs text-muted-foreground">
          All purchases are simulated for demonstration purposes. No real money transactions occur.
        </p>
      </div>
    </div>
  );
}
