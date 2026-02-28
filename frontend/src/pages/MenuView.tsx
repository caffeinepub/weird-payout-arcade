import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Gamepad2, Users, ShoppingBag, Trophy } from 'lucide-react';
import AdSlot from '../ads/AdSlot';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useEffect } from 'react';
import { useCreatePlayer } from '../hooks/useQueries';

export default function MenuView() {
  const navigate = useNavigate();
  const { identity, login, clear, isLoginSuccess } = useInternetIdentity();
  const createPlayer = useCreatePlayer();

  // Auto-create player on login
  useEffect(() => {
    if (identity && !identity.getPrincipal().isAnonymous()) {
      createPlayer.mutate();
    }
  }, [identity]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: 'url(/assets/generated/menu-bg.dim_1920x1080.png)' }}
      />

      {/* Menu banner ad */}
      <div className="absolute top-4 right-4 z-10">
        <AdSlot placement="menu-banner" />
      </div>

      <div className="relative z-10 max-w-4xl w-full space-y-8">
        {/* Logo */}
        <div className="flex flex-col items-center space-y-4">
          <img
            src="/assets/generated/weird-arcade-logo.dim_512x512.png"
            alt="Weird Payout Arcade"
            className="w-48 h-48 object-contain drop-shadow-2xl animate-pulse"
          />
          <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-accent via-primary to-chart-1 tracking-tight">
            WEIRD PAYOUT ARCADE
          </h1>
          <p className="text-xl text-muted-foreground font-medium">Play. Earn. Get Weird.</p>
        </div>

        {/* Auth section */}
        {!identity || identity.getPrincipal().isAnonymous() ? (
          <Card className="border-2 border-accent/50 bg-card/80 backdrop-blur">
            <CardHeader>
              <CardTitle>Sign In to Play</CardTitle>
              <CardDescription>Connect your Internet Identity to save progress and earn rewards</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={login} size="lg" className="w-full">
                Sign In
              </Button>
            </CardContent>
          </Card>
        ) : (
          <>
            {/* Main menu */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card
                className="border-2 border-primary/50 bg-card/80 backdrop-blur hover:border-primary transition-all cursor-pointer group"
                onClick={() => navigate({ to: '/game' })}
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl group-hover:text-primary transition-colors">
                    <Gamepad2 className="w-8 h-8" />
                    Solo Play
                  </CardTitle>
                  <CardDescription>Start a single-player game and earn rewards</CardDescription>
                </CardHeader>
              </Card>

              <Card
                className="border-2 border-chart-2/50 bg-card/80 backdrop-blur hover:border-chart-2 transition-all cursor-pointer group"
                onClick={() => navigate({ to: '/lobby' })}
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl group-hover:text-chart-2 transition-colors">
                    <Users className="w-8 h-8" />
                    Multiplayer
                  </CardTitle>
                  <CardDescription>Room Code (LAN-style) multiplayer matching</CardDescription>
                </CardHeader>
              </Card>

              <Card
                className="border-2 border-chart-4/50 bg-card/80 backdrop-blur hover:border-chart-4 transition-all cursor-pointer group"
                onClick={() => navigate({ to: '/shop' })}
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl group-hover:text-chart-4 transition-colors">
                    <ShoppingBag className="w-8 h-8" />
                    A-Coins Shop
                  </CardTitle>
                  <CardDescription>Purchase boost packages to increase payouts</CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-2 border-chart-5/50 bg-card/80 backdrop-blur">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <Trophy className="w-8 h-8" />
                    Leaderboard
                  </CardTitle>
                  <CardDescription>Coming soon - compete for top payouts</CardDescription>
                </CardHeader>
              </Card>
            </div>

            {/* Sign out */}
            <div className="flex justify-center">
              <Button onClick={clear} variant="outline" size="sm">
                Sign Out
              </Button>
            </div>
          </>
        )}

        {/* Footer */}
        <footer className="text-center text-sm text-muted-foreground pt-8">
          <p>
            Built with ❤️ using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                window.location.hostname
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground transition-colors"
            >
              caffeine.ai
            </a>
          </p>
          <p className="mt-2 text-xs">© {new Date().getFullYear()} Weird Payout Arcade. All payouts are simulated.</p>
        </footer>
      </div>
    </div>
  );
}
