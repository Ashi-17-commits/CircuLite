import { useAuth } from '@/hooks/use-auth';
import StatsCards from './stats-cards';
import CircularityChart from './circularity-chart';
import RecentBatchesTable from './recent-batches-table';

export default function BusinessDashboard() {
  const { user } = useAuth();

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

      <StatsCards />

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
