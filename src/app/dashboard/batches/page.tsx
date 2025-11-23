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

export default function BatchesPage() {
    const batches = mockBatches.filter(b => b.businessId === 'business-1');

  return (
    <div className="space-y-8">
        <div>
            <h1 className="text-3xl font-bold tracking-tight">Batches</h1>
            <p className="text-muted-foreground">View and manage all your material collection batches.</p>
        </div>
        <Card>
            <CardHeader>
                <CardTitle>All Batches</CardTitle>
                <CardDescription>A complete history of your batches.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Batch ID</TableHead>
                        <TableHead>Pickup Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Circularity</TableHead>
                        <TableHead className="text-right">Total Items</TableHead>
                        <TableHead></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {batches.map((batch) => (
                    <TableRow key={batch.id}>
                        <TableCell className="font-medium">{batch.id}</TableCell>
                        <TableCell>{new Date(batch.pickupDate).toLocaleDateString()}</TableCell>
                        <TableCell>
                            <Badge variant={statusVariant[batch.status] || 'default'} className="capitalize">
                                {batch.status.replace('_', ' ')}
                            </Badge>
                        </TableCell>
                        <TableCell>
                            <span className={batch.circularityPercent >= 80 ? 'text-green-600' : 'text-amber-600'}>
                                {batch.circularityPercent > 0 ? `${batch.circularityPercent}%` : 'N/A'}
                            </span>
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
    </div>
  );
}
