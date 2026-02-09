import { Job } from '@/types';
import { SectionWrapper } from '../molecules/section-wrapper';
import { Info, ClipboardList, PenTool, MapPin, Timer } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface JobMainContentProps {
  job: Job;
}

export function JobMainContent({ job }: JobMainContentProps) {
  const isVisit = job.job_type === 'VISIT';

  return (
    <div className="lg:col-span-8 space-y-10">
      <SectionWrapper 
        icon={Info} 
        title="Deskripsi Kampanye" 
        iconBg="bg-primary/10 text-primary"
      >
        <div className="p-8 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 prose prose-slate dark:prose-invert max-w-none">
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium whitespace-pre-wrap">
            {job.campaign_about || job.description || 'Belum ada deskripsi spesifik untuk kampanye ini.'}
          </p>
        </div>
      </SectionWrapper>

      <SectionWrapper 
        icon={ClipboardList} 
        title="Scope of Work (SOW)" 
        iconBg="bg-blue-500/10 text-blue-500"
      >
        <div className="p-8 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10">
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed font-medium text-base whitespace-pre-wrap">
            {job.sow || 'SOW belum didefinisikan secara detail.'}
          </p>
        </div>
      </SectionWrapper>

      <SectionWrapper 
        icon={PenTool} 
        title="Aturan Caption" 
        iconBg="bg-amber-500/10 text-amber-500"
      >
        <div className="p-8 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 prose prose-slate dark:prose-invert max-w-none">
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium text-sm whitespace-pre-wrap">
            {job.caption_rules || 'Gunakan gaya bahasa natural yang sesuai dengan persona Anda.'}
          </p>
        </div>
      </SectionWrapper>


    </div>
  );
}
