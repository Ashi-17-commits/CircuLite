import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, Percent, Recycle } from 'lucide-react';
import { mockBatches } from '@/lib/mock-data';

export default function StatsCards() {
  const totalItems = mockBatches
    .filter(b => b.status === 'completed')
    .reduce((sum, batch) => sum + batch.totalItems, 0);
  
  const latestCircularity = mockBatches.find(b => b.status === 'completed')?.circularityPercent || 0;

  const activeBatches = mockBatches.filter(b => b.status === 'in_progress').length;

  const stats = [
    {
      title: 'Items Processed (Last 30 Days)',
      value: totalItems,
      icon: Recycle,
      description: 'Total items in completed batches',
    },
    {
      title: 'Current Circularity',
      value: `${latestCircularity}%`,
      icon: Percent,
      description: 'Based on the latest completed batch',
    },
    {
      title: 'Active Batches',
      value: activeBatches,
      icon: Package,
      description: 'Batches currently in progress',
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
