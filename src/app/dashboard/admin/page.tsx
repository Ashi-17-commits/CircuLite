import BusinessListTable from '@/components/admin/business-list-table';

export default function AdminPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Admin Overview</h1>
        <p className="text-muted-foreground">
          Manage all businesses on the CircuLite platform.
        </p>
      </div>
      <BusinessListTable />
    </div>
  );
}
