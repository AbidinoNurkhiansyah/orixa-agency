'use client';

import { useParams, useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { jobService } from '@/services/job-service';
import { 
  ChevronLeft, 
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { JobDetailView } from '@/features/jobs/components/job-detail-view';

export default function JobDetailPage() {
  const params = useParams();
  const rawId = params?.id;
  const router = useRouter();
  const jobId = typeof rawId === 'string' ? Number(rawId) : 0;

  const { data: job, isLoading, error } = useQuery({
    queryKey: ['client-job', rawId],
    queryFn: () => jobService.getById(jobId),
    enabled: !!rawId,
  });

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
        <p className="text-slate-500 font-bold animate-pulse text-sm uppercase tracking-widest">Memuat Detail Project...</p>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center px-4">
        <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
        <h2 className="text-2xl font-black text-slate-900 dark:text-white">Oops! Project Tidak Ditemukan</h2>
        <p className="text-slate-500 mt-2 mb-6">Mungkin data telah dihapus atau URL tidak valid.</p>
        <Button onClick={() => router.push('/client/job-saya')} variant="outline" className="rounded-xl font-bold cursor-pointer">
           Kembali ke Daftar Project
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <Button 
          variant="ghost" 
          onClick={() => router.back()}
          className="hover:bg-transparent -ml-4 group font-bold text-slate-500 hover:text-primary transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" /> Kembali
        </Button>
        <div className="flex gap-3">
           <Button variant="outline" className="rounded-xl font-bold border-slate-200 dark:border-white/10 h-10">
              Butuh Bantuan?
           </Button>
        </div>
      </div>

      <JobDetailView 
        job={job} 
        timeline={job.timelines || []} 
        role="CLIENT" 
      />
    </div>
  );
}
