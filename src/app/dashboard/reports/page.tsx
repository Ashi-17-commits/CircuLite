"use client";

import ReportsList from '@/components/reports/reports-list';
import { Button } from '@/components/ui/button';

export default function ReportsPage() {
    const handleGenerateReport = () => {
        // In a real app, this would trigger a server action
        // to generate a new report document in Firestore.
        alert("Generating new monthly report... (simulation)");
    }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
          <p className="text-muted-foreground">
            Your monthly circularity reports are available here.
          </p>
        </div>
        <Button onClick={handleGenerateReport}>Generate Monthly Report</Button>
      </div>

      <ReportsList />
    </div>
  );
}
