import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useSearch } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, Play, Pause, RotateCcw } from 'lucide-react';
import HudBar from '../components/HudBar';
import AdSlot from '../ads/AdSlot';
import { levels, type LevelDefinition } from './levels';
import { usePayoutState } from '../state/usePayoutState';
import { useBoostState } from '../state/useBoostState';

export default function GameView() {
  const navigate = useNavigate();
  const searchParams = useSearch({ strict: false }) as { level?: number; seed?: number };
  const { addReward } = usePayoutState();
  const { activeBoost } = useBoostState();

  const [currentLevelIndex, setCurrentLevelIndex] = useState(searchParams.level || 0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [score, setScore] = useState(0);

  const currentLevel: LevelDefinition = levels[currentLevelIndex] || levels[0];

  // Game loop
  useEffect(() => {
    if (!isPlaying || isPaused) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 1;
        if (next >= 100) {
          handleLevelComplete();
          return 100;
        }
        return next;
      });

      // Simulate scoring
      setScore((prev) => prev + Math.floor(Math.random() * 10) + 5);
    }, 100);

    return () => clearInterval(interval);
  }, [isPlaying, isPaused]);

  const handleLevelComplete = useCallback(() => {
    setIsPlaying(false);
    const baseReward = currentLevel.baseReward + score;
    const finalReward = activeBoost ? Math.floor(baseReward * activeBoost.boost.multiplier) : baseReward;
    addReward(finalReward, `Level ${currentLevelIndex + 1} Complete`);

    // Navigate to results
    navigate({
      to: '/results',
      search: { level: currentLevelIndex, score, reward: finalReward, nextLevel: currentLevelIndex + 1 },
    });
  }, [currentLevelIndex, score, activeBoost, addReward, navigate]);

  const startGame = () => {
    setIsPlaying(true);
    setIsPaused(false);
    setProgress(0);
    setScore(0);
  };

  const togglePause = () => {
    setIsPaused(!isPaused);
  };

  const resetLevel = () => {
    setIsPlaying(false);
    setIsPaused(false);
    setProgress(0);
    setScore(0);
  };

  return (
    <div className="min-h-screen p-4">
      {/* HUD */}
      <HudBar />

      {/* Back button */}
      <Button variant="ghost" size="sm" onClick={() => navigate({ to: '/' })} className="mb-4">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Menu
      </Button>

      <div className="max-w-6xl mx-auto space-y-6">
        {/* Level info */}
        <Card className="border-2 border-primary/50">
          <CardHeader>
            <CardTitle className="text-3xl">
              Level {currentLevelIndex + 1}: {currentLevel.name}
            </CardTitle>
            <p className="text-muted-foreground">{currentLevel.objective}</p>
          </CardHeader>
        </Card>

        {/* Game area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main game canvas */}
          <Card className="lg:col-span-2 border-2 border-accent/50">
            <CardContent className="p-8">
              <div className="aspect-video bg-gradient-to-br from-accent/20 to-primary/20 rounded-lg flex items-center justify-center relative overflow-hidden">
                {/* Weird game visuals */}
                <div className="absolute inset-0 grid grid-cols-8 grid-rows-6 gap-1 p-4">
                  {Array.from({ length: 48 }).map((_, i) => (
                    <div
                      key={i}
                      className="rounded transition-all duration-300"
                      style={{
                        backgroundColor: `oklch(${0.5 + Math.sin(progress / 10 + i) * 0.3} ${
                          0.15 + Math.cos(progress / 15 + i) * 0.1
                        } ${(i * 360) / 48})`,
                        transform: `scale(${0.8 + Math.sin(progress / 20 + i) * 0.2})`,
                      }}
                    />
                  ))}
                </div>

                {/* Game state overlay */}
                {!isPlaying && (
                  <div className="relative z-10 text-center space-y-4">
                    <h2 className="text-4xl font-bold">Ready to Play?</h2>
                    <Button size="lg" onClick={startGame}>
                      <Play className="w-5 h-5 mr-2" />
                      Start Level
                    </Button>
                  </div>
                )}

                {isPaused && (
                  <div className="absolute inset-0 bg-background/80 backdrop-blur flex items-center justify-center z-20">
                    <div className="text-center space-y-4">
                      <h2 className="text-4xl font-bold">Paused</h2>
                      <Button size="lg" onClick={togglePause}>
                        <Play className="w-5 h-5 mr-2" />
                        Resume
                      </Button>
                    </div>
                  </div>
                )}
              </div>

              {/* Progress bar */}
              {isPlaying && (
                <div className="mt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span>{progress}%</span>
                  </div>
                  <Progress value={progress} className="h-3" />
                </div>
              )}

              {/* Controls */}
              {isPlaying && (
                <div className="mt-4 flex gap-2">
                  <Button onClick={togglePause} variant="outline">
                    <Pause className="w-4 h-4 mr-2" />
                    {isPaused ? 'Resume' : 'Pause'}
                  </Button>
                  <Button onClick={resetLevel} variant="outline">
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Restart
                  </Button>
                </div>
              )}

              {/* Score */}
              <div className="mt-4 text-center">
                <p className="text-2xl font-bold text-primary">Score: {score}</p>
              </div>
            </CardContent>
          </Card>

          {/* In-game billboard ad */}
          <div className="space-y-4">
            <Card className="border-2 border-chart-3/50">
              <CardHeader>
                <CardTitle className="text-sm">Sponsored</CardTitle>
              </CardHeader>
              <CardContent>
                <div
                  className="relative rounded-lg overflow-hidden"
                  style={{
                    backgroundImage: 'url(/assets/generated/billboard-frame.dim_1024x512.png)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                >
                  <div className="p-4">
                    <AdSlot placement="in-game-billboard" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Level objectives */}
            <Card className="border-2 border-muted/50">
              <CardHeader>
                <CardTitle className="text-sm">Objectives</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-sm">{currentLevel.objective}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-chart-2" />
                  <span className="text-sm">Reach 100% progress</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-chart-4" />
                  <span className="text-sm">Maximize your score</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
