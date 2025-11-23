import { useAuth } from '@/hooks/use-auth';
import StatsCards from './stats-cards';
import CircularityChart from './circularity-chart';
import RecentBatchesTable from './recent-batches-table';
import CircularityHealthIndicator from './circularity-health-indicator';
import { mockBatches } from '@/lib/mock-data';

export default function BusinessDashboard() {
  const { user } = useAuth();

  const latestCompletedBatch = mockBatches
    .filter(b => b.businessId === user?.businessId && b.status === 'completed')
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())[0];

  const circularityPercent = latestCompletedBatch?.circularityPercent ?? 0;

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome, {user?.name.split(' ')[0]}
        </h1>
        <p className="text-muted-foreground">
          Here's an overview of your circularity performance.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <div className="md:col-span-3">
            <StatsCards />
        </div>
        <div className="md:col-span-1">
            <CircularityHealthIndicator circularityPercent={circularityPercent} />
        </div>
      </div>


      <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <CircularityChart />
        </div>
        <div className="lg:col-span-2">
          <RecentBatchesTable />
        </div>
      </div>
    </div>
  );
}
