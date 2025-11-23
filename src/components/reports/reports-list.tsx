"use client";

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
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
  } from "@/components/ui/dialog"
import { Button } from '@/components/ui/button';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { mockReports } from '@/lib/mock-data';
import type { Report } from '@/lib/types';
import { Eye } from 'lucide-react';

const COLORS = ['hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))'];

const ReportDetailDialog = ({ report }: { report: Report }) => {
    const data = [
        { name: 'Repaired', value: report.repairedCount },
        { name: 'Reused', value: report.reusedCount },
        { name: 'Recycled', value: report.recycledCount },
        { name: 'Repurposed', value: report.repurposedCount },
    ];

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="outline" size="sm">
                    <Eye className="mr-2 h-4 w-4" /> View Details
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Report for {report.period}</DialogTitle>
                    <DialogDescription>
                        Circularity breakdown for the period. Total items: {report.totalItems}.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={data} cx="50%" cy="50%" labelLine={false} outerRadius={80} fill="#8884d8" dataKey="value">
                                    {data.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <ul className="space-y-2 text-sm">
                       {data.map(d => (
                           <li key={d.name} className="flex justify-between">
                               <span className="text-muted-foreground">{d.name}</span>
                               <span className="font-medium">{d.value}</span>
                           </li>
                       ))}
                    </ul>
                </div>
            </DialogContent>
        </Dialog>
    );
};


export default function ReportsList() {
  const reports = mockReports;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Report History</CardTitle>
        <CardDescription>Your archive of past performance.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Period</TableHead>
              <TableHead>Circularity</TableHead>
              <TableHead className="text-right">Total Items</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {reports.map((report) => (
              <TableRow key={report.id}>
                <TableCell className="font-medium">{report.period}</TableCell>
                <TableCell>
                  <span className={report.circularityPercent >= 80 ? 'font-semibold text-green-600' : 'font-semibold text-amber-600'}>
                    {report.circularityPercent}%
                  </span>
                </TableCell>
                <TableCell className="text-right">{report.totalItems}</TableCell>
                <TableCell className="text-right">
                    <ReportDetailDialog report={report} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
