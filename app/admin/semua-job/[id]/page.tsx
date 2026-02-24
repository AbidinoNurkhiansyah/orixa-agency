// Force update for Vercel deployment
'use client';

import * as React from 'react';
import { JobDetailView } from '@/features/jobs/components/job-detail-view';
import { Job, JobTimeline, JobStatus } from '@/types';
import { use } from 'react';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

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
  job_type: 'NON_VISIT',
  social_media: ['TIKTOK', 'INSTAGRAM'],
  registration_start_date: '2026-05-01',
  registration_end_date: '2026-05-15',
  campaign_start_date: '2026-06-01',
  campaign_end_date: '2026-06-30',
  post_start_date: '2026-06-15',
  post_end_date: '2026-06-25',
  gender_target: 'ALL',
  niche: 'FASHION',
  age_min: 18,
  age_max: 35,
  min_followers: 10000,
  talent_domicile: ['Jakarta', 'Bandung'],
  campaign_about: 'Summer collection awareness campaign',
  sow: '1 TikTok Video, 1 IG Reel',
  caption_rules: 'Must include #SummerVibes',
  related_links: [{ url: 'https://example.com' }],
  location: ['Online'],
  visit_time: []
};

const mockTimeline: JobTimeline[] = [
  {
    job_timeline_id: 1,
    job_id: 442,
    title: "Kick-off Meeting & Concept Approval",
    description: "Pertemuan antara Client dan Admin untuk menyetujui konsep kreatif dan moodboard.",
    assigned_role: 'ADMIN',
    status: 'DONE',
    due_date: '2026-06-03',
    created_at: '',
    updated_at: ''
  },
  {
    job_timeline_id: 2,
    job_id: 442,
    title: "Talent Selection",
    description: "Memilih talent yang sesuai dengan kriteria brand dari database Orixa.",
    assigned_role: 'ADMIN',
    status: 'DONE',
    due_date: '2026-06-05',
    created_at: '',
    updated_at: ''
  },
  {
    job_timeline_id: 3,
    job_id: 442,
    title: "Video Shooting - Video 1 (Product Focus)",
    description: "Proses shooting video pertama oleh talent pilihan.",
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
    description: "Proses shooting video kedua dengan tema penggunaan produk sehari-hari.",
    assigned_role: 'TALENT',
    status: 'REVISION',
    due_date: '2026-06-15',
    created_at: '',
    updated_at: ''
  },
  {
    job_timeline_id: 5,
    job_id: 442,
    title: "Final Editing & QC",
    description: "Editing akhir oleh tim kreatif agency dan Quality Control sebelum dikirim ke Client.",
    assigned_role: 'ADMIN',
    status: 'PENDING',
    due_date: '2026-06-25',
    created_at: '',
    updated_at: ''
  }
];

export default function AdminJobDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);

  return (
    <div className="space-y-6">
       <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
             <span>Admin</span>
             <span>/</span>
             <span>Semua Job</span>
             <span>/</span>
             <span className="text-primary font-bold">Timeline Management</span>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-6">
             <Plus className="w-4 h-4 mr-2" /> Tambah Milestones Task
          </Button>
       </div>
       <JobDetailView 
         job={mockJob} 
         timeline={mockTimeline} 
         role="ADMIN" 
       />
    </div>
  );
}
