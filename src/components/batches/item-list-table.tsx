"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { mockItems } from '@/lib/mock-data';
import type { Item } from '@/lib/types';
import { useAuth } from '@/hooks/use-auth';

const categoryColors: { [key: string]: string } = {
  repairable: 'bg-blue-100 text-blue-800',
  reusable: 'bg-green-100 text-green-800',
  recyclable: 'bg-yellow-100 text-yellow-800',
  repurposable: 'bg-purple-100 text-purple-800',
};

const statusColors: { [key: string]: string } = {
    collected: 'bg-gray-100 text-gray-800',
    sorted: 'bg-indigo-100 text-indigo-800',
    routed: 'bg-pink-100 text-pink-800',
    completed: 'bg-teal-100 text-teal-800',
};

export default function ItemListTable({ batchId }: { batchId: string }) {
  const [items, setItems] = useState<Item[]>(() =>
    mockItems.filter((item) => item.batchId === batchId)
  );
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  const handleStatusChange = (itemId: string, newStatus: Item['status']) => {
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === itemId ? { ...item, status: newStatus } : item
      )
    );
    // Here you would call a server action to update the item in Firestore
    console.log(`Updated item ${itemId} to status ${newStatus}`);
  };
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>Items in Batch</CardTitle>
        <CardDescription>A list of all items collected in this batch.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Item ID</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.slice(0, 10).map((item) => ( // Paginate or virtualize for real app
              <TableRow key={item.id}>
                <TableCell className="font-mono text-xs">{item.qrCode}</TableCell>
                <TableCell className="capitalize">{item.itemType}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={`capitalize ${categoryColors[item.category]}`}>{item.category}</Badge>
                </TableCell>
                <TableCell>
                  {isAdmin ? (
                    <Select
                      value={item.status}
                      onValueChange={(newStatus: Item['status']) =>
                        handleStatusChange(item.id, newStatus)
                      }
                    >
                      <SelectTrigger className="w-[120px] h-8 text-xs">
                        <SelectValue placeholder="Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="collected">Collected</SelectItem>
                        <SelectItem value="sorted">Sorted</SelectItem>
                        <SelectItem value="routed">Routed</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                      </SelectContent>
                    </Select>
                  ) : (
                    <Badge variant="outline" className={`capitalize ${statusColors[item.status]}`}>{item.status}</Badge>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {items.length > 10 && <p className="text-center text-sm text-muted-foreground mt-4">Showing first 10 of {items.length} items.</p>}
      </CardContent>
    </Card>
  );
}
