import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useAdTracking } from '../ads/useAdTracking';

export default function AdMetricsPanel() {
  const { impressions, totalRevenue } = useAdTracking();

  const placementStats = impressions.reduce((acc, imp) => {
    if (!acc[imp.placement]) {
      acc[imp.placement] = { count: 0, revenue: 0 };
    }
    acc[imp.placement].count++;
    acc[imp.placement].revenue += 0.05; // Simulated revenue per impression
    return acc;
  }, {} as Record<string, { count: number; revenue: number }>);

  return (
    <Card className="border-2 border-chart-2/50">
      <CardHeader>
        <CardTitle>Ad Metrics (Simulated)</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-4 p-4 bg-chart-2/20 rounded-lg">
          <p className="text-sm text-muted-foreground">Total Simulated Revenue</p>
          <p className="text-3xl font-bold text-chart-2">${totalRevenue.toFixed(2)}</p>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Placement</TableHead>
              <TableHead className="text-right">Impressions</TableHead>
              <TableHead className="text-right">Revenue</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {Object.entries(placementStats).map(([placement, stats]) => (
              <TableRow key={placement}>
                <TableCell className="font-medium">{placement}</TableCell>
                <TableCell className="text-right">{stats.count}</TableCell>
                <TableCell className="text-right">${stats.revenue.toFixed(2)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
