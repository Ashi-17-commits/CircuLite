"use client"

import React, { useState } from 'react';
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
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Eye } from 'lucide-react';
import { mockBusinesses, mockBatches } from '@/lib/mock-data';
import type { Business } from '@/lib/types';

export default function BusinessListTable() {
  const [filter, setFilter] = useState('');

  const filteredBusinesses = mockBusinesses.filter(
    (business) =>
      business.name.toLowerCase().includes(filter.toLowerCase()) ||
      business.address.toLowerCase().includes(filter.toLowerCase())
  );

  const getActiveBatchesCount = (businessId: string) => {
    return mockBatches.filter(
      (batch) => batch.businessId === businessId && batch.status === 'in_progress'
    ).length;
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
                <CardTitle>All Businesses</CardTitle>
                <CardDescription>
                A list of all businesses using CircuLite.
                </CardDescription>
            </div>
            <Input
                placeholder="Filter by name or city..."
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="max-w-sm"
            />
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Business</TableHead>
              <TableHead>Plan</TableHead>
              <TableHead>CSR Sponsor</TableHead>
              <TableHead className="text-center">Active Batches</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredBusinesses.map((business: Business) => (
              <TableRow key={business.id}>
                <TableCell>
                  <div className="font-medium">{business.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {business.email}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={business.subscriptionPlan === 'premium' ? 'default' : 'secondary'} className="capitalize">
                    {business.subscriptionPlan}
                  </Badge>
                </TableCell>
                <TableCell>{business.csrSponsor || 'N/A'}</TableCell>
                <TableCell className="text-center">
                  {getActiveBatchesCount(business.id)}
                </TableCell>
                <TableCell className="text-right">
                  <Link href={`/dashboard`} passHref>
                    <Button variant="outline" size="sm">
                      <Eye className="mr-2 h-4 w-4" />
                      View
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
