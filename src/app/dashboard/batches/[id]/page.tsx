import { mockBatches } from '@/lib/mock-data';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import ItemListTable from '@/components/batches/item-list-table';

export default function BatchDetailPage({ params }: { params: { id: string } }) {
  const batch = mockBatches.find((b) => b.id === params.id);

  if (!batch) {
    notFound();
  }

  const batchDetails = [
      { label: 'Batch ID', value: batch.id },
      { label: 'Pickup Date', value: new Date(batch.pickupDate).toLocaleDateString() },
      { label: 'Created At', value: new Date(batch.createdAt).toLocaleString() },
      { label: 'Total Items', value: batch.totalItems },
  ]

  const statusVariant = {
    pending: 'secondary',
    in_progress: 'outline',
    completed: 'default',
  } as const;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Batch Details</h1>
        <p className="text-muted-foreground">Detailed information for batch {batch.id}.</p>
      </div>

      <Card>
        <CardHeader>
            <div className="flex justify-between items-start">
                <div>
                    <CardTitle>Batch Summary</CardTitle>
                    <CardDescription>Overview of the batch's properties.</CardDescription>
                </div>
                <Badge variant={statusVariant[batch.status]} className="capitalize text-base px-3 py-1">
                    {batch.status.replace('_', ' ')}
                </Badge>
            </div>
        </CardHeader>
        <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                {batchDetails.map(detail => (
                    <div key={detail.label}>
                        <p className="text-muted-foreground">{detail.label}</p>
                        <p className="font-medium">{detail.value}</p>
                    </div>
                ))}
                 <div>
                    <p className="text-muted-foreground">Circularity</p>
                    <p className={`font-medium ${batch.circularityPercent >= 80 ? 'text-green-600' : 'text-amber-600'}`}>
                        {batch.circularityPercent > 0 ? `${batch.circularityPercent}%` : 'N/A'}
                    </p>
                </div>
            </div>
        </CardContent>
      </Card>
      
      <ItemListTable batchId={batch.id} />
    </div>
  );
}
