'use client';

import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ClientStats } from '@/features/client/components/client-stats';
import { ActiveJobsCard } from '@/features/client/components/active-jobs-card';
import { PaymentTimelineCard } from '@/features/client/components/payment-timeline-card';
import { CreateJobDialog } from '@/features/jobs/components/create-job-dialog';

export default function ClientDashboard() {
  return (
    <div className="space-y-5 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
          <p className="text-slate-400 mt-1">Selamat datang kembali. Berikut adalah ringkasan kampanye Anda.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="bg-white/5 border-white/10 hover:bg-white/10 h-11 px-6 rounded-xl font-bold text-xs">
            Export Report
          </Button>
          <CreateJobDialog />
        </div>
      </div>

      <ClientStats />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <ActiveJobsCard />
        <PaymentTimelineCard />
      </div>
    </div>
  );
}
