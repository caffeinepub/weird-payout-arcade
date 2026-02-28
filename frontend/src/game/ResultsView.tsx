import { useNavigate, useSearch } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trophy, ArrowRight, RotateCcw, Home } from 'lucide-react';
import AdSlot from '../ads/AdSlot';
import { levels } from './levels';
import { useBoostState } from '../state/useBoostState';

export default function ResultsView() {
  const navigate = useNavigate();
  const searchParams = useSearch({ strict: false }) as {
    level?: number;
    score?: number;
    reward?: number;
    nextLevel?: number;
  };
  const { activeBoost } = useBoostState();

  const level = searchParams.level || 0;
  const score = searchParams.score || 0;
  const reward = searchParams.reward || 0;
  const nextLevel = searchParams.nextLevel || 1;
  const hasNextLevel = nextLevel < levels.length;

  return (
    <div className="min-h-screen p-4 flex items-center justify-center">
      <div className="max-w-4xl w-full space-y-6">
        {/* Results card */}
        <Card className="border-2 border-primary/50">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <Trophy className="w-24 h-24 text-primary animate-pulse" />
            </div>
            <CardTitle className="text-4xl">Level Complete!</CardTitle>
            <p className="text-muted-foreground">Level {level + 1}: {levels[level]?.name}</p>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-accent/20 rounded-lg">
                <p className="text-sm text-muted-foreground">Final Score</p>
                <p className="text-3xl font-bold text-primary">{score}</p>
              </div>
              <div className="text-center p-4 bg-chart-2/20 rounded-lg">
                <p className="text-sm text-muted-foreground">Reward Earned</p>
                <p className="text-3xl font-bold text-chart-2">${reward}</p>
                {activeBoost && (
                  <Badge variant="outline" className="mt-2">
                    {activeBoost.boost.multiplier}x Boost Active
                  </Badge>
                )}
              </div>
            </div>

            {/* Boost info */}
            {activeBoost && (
              <div className="p-4 bg-chart-4/20 rounded-lg border border-chart-4/50">
                <p className="text-sm text-center">
                  Your A-coin boost increased this reward by {((activeBoost.boost.multiplier - 1) * 100).toFixed(0)}%!
                </p>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-col gap-3">
              {hasNextLevel && (
                <Button size="lg" onClick={() => navigate({ to: '/game', search: { level: nextLevel } })}>
                  Next Level
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              )}
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate({ to: '/game', search: { level } })}
              >
                <RotateCcw className="w-5 h-5 mr-2" />
                Replay Level
              </Button>
              <Button size="lg" variant="ghost" onClick={() => navigate({ to: '/' })}>
                <Home className="w-5 h-5 mr-2" />
                Back to Menu
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Post-level ad */}
        <div className="flex justify-center">
          <AdSlot placement="results-screen" />
        </div>

        {/* Disclaimer */}
        <p className="text-center text-xs text-muted-foreground">
          All payouts are simulated and for entertainment purposes only.
        </p>
      </div>
    </div>
  );
}
