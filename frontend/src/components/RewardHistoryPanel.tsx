import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { usePayoutState } from '../state/usePayoutState';

export default function RewardHistoryPanel() {
  const { rewardHistory } = usePayoutState();

  return (
    <Card className="border-2 border-muted/50">
      <CardHeader>
        <CardTitle>Recent Rewards</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-64">
          <div className="space-y-2">
            {rewardHistory.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">No rewards yet. Start playing!</p>
            ) : (
              rewardHistory.map((reward, index) => (
                <div key={index} className="flex justify-between items-center p-2 bg-muted/50 rounded">
                  <div>
                    <p className="text-sm font-medium">{reward.type}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(reward.timestamp).toLocaleTimeString()}
                    </p>
                  </div>
                  <p className="text-sm font-bold text-primary">+${reward.amount}</p>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
