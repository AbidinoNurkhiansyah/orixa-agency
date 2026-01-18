'use client';

import { Activity } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { DashboardStats } from '@/features/admin/components/dashboard-stats';
import { JobMonitoringCard } from '@/features/jobs/components/job-monitoring-card';
import { RecentPaymentsCard } from '@/features/payments/components/recent-payments-card';

export default function AdminDashboard() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">System Administration</h1>
          <p className="text-slate-400 mt-1">Control center untuk manajemen operasional Orixa Agency.</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 py-1.5 px-3">
            <Activity className="w-3.5 h-3.5 mr-2 animate-pulse" /> System Online
          </Badge>
        </div>
      </div>

      <DashboardStats />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <JobMonitoringCard />
        <RecentPaymentsCard />
      </div>
    </div>
  );
}
