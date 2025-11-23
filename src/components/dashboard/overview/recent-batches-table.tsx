import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { mockBatches } from '@/lib/mock-data';

const statusVariant = {
  pending: 'secondary',
  in_progress: 'outline',
  completed: 'default',
} as const;

export default function RecentBatchesTable() {
    const recentBatches = mockBatches.filter(b => b.businessId === 'business-1').slice(0, 5);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Batches</CardTitle>
        <CardDescription>An overview of your most recent pickups.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Batch ID</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Items</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recentBatches.map((batch) => (
              <TableRow key={batch.id}>
                <TableCell>
                  <div className="font-medium">{batch.id}</div>
                  <div className="text-sm text-muted-foreground">
                    Pickup: {new Date(batch.pickupDate).toLocaleDateString()}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={statusVariant[batch.status] || 'default'} className="capitalize">
                    {batch.status.replace('_', ' ')}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">{batch.totalItems}</TableCell>
                <TableCell className="text-right">
                    <Link href={`/dashboard/batches/${batch.id}`} passHref>
                        <Button variant="ghost" size="icon" asChild>
                            <a><ArrowRight className="h-4 w-4" /></a>
                        </Button>
                    </Link>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
