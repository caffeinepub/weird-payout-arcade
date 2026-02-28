import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Users, Copy, Check } from 'lucide-react';
import { useRoom } from './useRoom';
import { toast } from 'sonner';

export default function LobbyView() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<'select' | 'create' | 'join'>('select');
  const [roomCode, setRoomCode] = useState('');
  const [joinCode, setJoinCode] = useState('');
  const [copied, setCopied] = useState(false);

  const { room, createRoom, joinRoom, setReady, isReady, startMatch } = useRoom();

  const handleCreateRoom = async () => {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    setRoomCode(code);
    await createRoom.mutateAsync(code);
    setMode('create');
    toast.success('Room created!');
  };

  const handleJoinRoom = async () => {
    if (!joinCode.trim()) {
      toast.error('Please enter a room code');
      return;
    }
    await joinRoom.mutateAsync(joinCode.toUpperCase());
    setRoomCode(joinCode.toUpperCase());
    setMode('create');
    toast.success('Joined room!');
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(roomCode);
    setCopied(true);
    toast.success('Room code copied!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleStartMatch = () => {
    const seed = Math.floor(Math.random() * 10000);
    startMatch(seed);
    navigate({ to: '/game', search: { level: 0, seed } });
  };

  if (mode === 'select') {
    return (
      <div className="min-h-screen p-4 flex items-center justify-center">
        <div className="max-w-2xl w-full space-y-6">
          <Button variant="ghost" size="sm" onClick={() => navigate({ to: '/' })}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Menu
          </Button>

          <Card className="border-2 border-chart-2/50">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <Users className="w-16 h-16 text-chart-2" />
              </div>
              <CardTitle className="text-3xl">Multiplayer Lobby</CardTitle>
              <CardDescription>Room Code (LAN-style) player matching</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button size="lg" className="w-full" onClick={handleCreateRoom} disabled={createRoom.isPending}>
                Create New Room
              </Button>
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">Or</span>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="joinCode">Enter Room Code</Label>
                <div className="flex gap-2">
                  <Input
                    id="joinCode"
                    placeholder="ABC123"
                    value={joinCode}
                    onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                    maxLength={6}
                  />
                  <Button onClick={handleJoinRoom} disabled={joinRoom.isPending}>
                    Join
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 flex items-center justify-center">
      <div className="max-w-2xl w-full space-y-6">
        <Button variant="ghost" size="sm" onClick={() => setMode('select')}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Leave Room
        </Button>

        <Card className="border-2 border-chart-2/50">
          <CardHeader>
            <CardTitle className="text-2xl">Room: {roomCode}</CardTitle>
            <CardDescription>Share this code with other players</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Room code display */}
            <div className="flex items-center gap-2 p-4 bg-accent/20 rounded-lg">
              <code className="text-3xl font-bold flex-1 text-center tracking-widest">{roomCode}</code>
              <Button size="icon" variant="outline" onClick={handleCopyCode}>
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </Button>
            </div>

            {/* Players list */}
            <div className="space-y-2">
              <Label>Players in Lobby</Label>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span>You</span>
                  </div>
                  <Badge variant={isReady ? 'default' : 'outline'}>
                    {isReady ? 'Ready' : 'Not Ready'}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Ready button */}
            <Button
              size="lg"
              className="w-full"
              variant={isReady ? 'outline' : 'default'}
              onClick={() => setReady(!isReady)}
            >
              {isReady ? 'Not Ready' : 'Ready Up'}
            </Button>

            {/* Start button (only if ready) */}
            {isReady && (
              <Button size="lg" className="w-full" onClick={handleStartMatch}>
                Start Match
              </Button>
            )}

            {/* Info */}
            <p className="text-xs text-center text-muted-foreground">
              All players will start from the same level with synchronized game state
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
