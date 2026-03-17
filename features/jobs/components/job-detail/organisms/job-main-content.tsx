import { Job } from '@/types';
import { SectionWrapper } from '../molecules/section-wrapper';
import { Info, ClipboardList, PenTool, MapPin, Timer, Gift, Globe } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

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
        icon={Gift} 
        title="Benefit Tambahan" 
        iconBg="bg-emerald-500/10 text-emerald-500"
      >
        <div className="p-8 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 flex flex-wrap gap-2">
          {job.benefits && job.benefits.length > 0 ? (
            job.benefits.map((benefit, i) => (
              <Badge key={i} className="px-4 py-2 bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20 rounded-xl">
                {benefit}
              </Badge>
            ))
          ) : (
            <p className="text-slate-500 dark:text-slate-400 italic text-sm font-medium">
              Tidak ada benefit tambahan selain fee.
            </p>
          )}
        </div>
      </SectionWrapper>

      <SectionWrapper 
        icon={Timer} 
        title="Jadwal Project" 
        iconBg="bg-rose-500/10 text-rose-500"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: 'Registrasi', start: job.registration_start_date, end: job.registration_end_date, color: 'bg-blue-50 text-blue-700 border-blue-100' },
            { label: 'Campaign', start: job.campaign_start_date, end: job.campaign_end_date, color: 'bg-emerald-50 text-emerald-700 border-emerald-100' },
            { label: 'Posting', start: job.post_start_date, end: job.post_end_date, color: 'bg-amber-50 text-amber-700 border-amber-100' },
          ].map((item, i) => (
            <div key={i} className={cn("p-4 rounded-2xl border flex flex-col gap-1", item.color)}>
              <span className="text-[10px] font-black uppercase tracking-widest opacity-60">{item.label}</span>
              <div className="flex flex-col">
                <span className="text-xs font-bold leading-tight">
                  {item.start ? new Date(item.start).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) : 'TBA'}
                </span>
                <div className="flex items-center gap-2">
                   <div className="h-[1px] w-2 bg-current opacity-30" />
                   <span className="text-xs font-bold leading-tight">
                    {item.end ? new Date(item.end).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) : 'TBA'}
                  </span>
                </div>
              </div>
            </div>
          ))}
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

      <SectionWrapper 
        icon={Globe} 
        title="Link Referensi" 
        iconBg="bg-slate-500/10 text-slate-500"
      >
        <div className="p-8 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 flex flex-col gap-3">
          {job.related_links && job.related_links.length > 0 ? (
            job.related_links.map((link, i) => (
              <a 
                key={i} 
                href={link.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5 hover:border-primary/30 hover:bg-primary/5 transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-white dark:bg-white/10 border border-slate-200 dark:border-white/10 flex items-center justify-center group-hover:bg-primary/10 group-hover:border-primary/20 transition-colors">
                   <Globe className="w-5 h-5 text-slate-400 group-hover:text-primary transition-colors" />
                </div>
                <div className="flex flex-col">
                   <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Link #{i + 1}</span>
                   <span className="text-sm font-bold text-slate-600 dark:text-slate-300 truncate max-w-md">
                     {link.url}
                   </span>
                </div>
              </a>
            ))
          ) : (
            <p className="text-slate-500 dark:text-slate-400 italic text-sm font-medium text-center py-4">
              Tidak ada link referensi tambahan.
            </p>
          )}
        </div>
      </SectionWrapper>


    </div>
  );
}
