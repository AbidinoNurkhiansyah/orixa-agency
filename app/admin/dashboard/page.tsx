'use client';

import { DashboardStats } from '@/features/admin/components/dashboard-stats';
import { JobMonitoringCard } from '@/features/jobs/components/job-monitoring-card';
import { JobsLineChart } from '@/features/admin/components/jobs-line-chart';
import { UsersBarChart } from '@/features/admin/components/users-bar-chart';

export default function AdminDashboard() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <DashboardStats />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <JobsLineChart />
        <UsersBarChart />
      </div>
    </div>
  );
}
