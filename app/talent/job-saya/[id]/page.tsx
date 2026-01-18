'use client';

import * as React from 'react';
import { JobDetailView } from '@/features/jobs/components/job-detail-view';
import { Job, JobTimeline, JobStatus } from '@/types';
import { use } from 'react';

// Mock Data for demonstration
const mockJob: Job = {
  job_id: 442,
  title: "Produksi Video Ads TikTok - Summer Collection",
  description: "Kampanye video pendek untuk promosi koleksi musim panas 2026. Mencakup 3 video talent dan 1 video kompilasi editing dari Agency.",
  status: 'ACTIVE' as JobStatus,
  client_id: 1,
  admin_id: 3,
  dp_amount: 15000000,
  total_amount: 45000000,
  start_date: '2026-06-01',
  end_date: '2026-06-30',
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
};

const mockTimeline: JobTimeline[] = [
  {
    job_timeline_id: 3,
    job_id: 442,
    title: "Video Shooting - Video 1 (Product Focus)",
    description: "Proses shooting video pertama oleh talent pilihan. Pastikan lighting natural.",
    assigned_role: 'TALENT',
    status: 'DONE',
    due_date: '2026-06-10',
    created_at: '',
    updated_at: ''
  },
  {
    job_timeline_id: 4,
    job_id: 442,
    title: "Video Shooting - Video 2 (Lifestyle)",
    description: "Proses shooting video kedua dengan tema penggunaan produk sehari-hari di area outdoor.",
    assigned_role: 'TALENT',
    status: 'PENDING',
    due_date: '2026-06-15',
    created_at: '',
    updated_at: ''
  }
];

export default function TalentJobDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);

  return (
    <div className="space-y-6">
       <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
          <span>Dashboard</span>
          <span>/</span>
          <span>Job Saya</span>
          <span>/</span>
          <span className="text-primary font-medium tracking-tight">Eksekusi Job</span>
       </div>
       <JobDetailView 
         job={mockJob} 
         timeline={mockTimeline} 
         role="TALENT" 
       />
    </div>
  );
}
