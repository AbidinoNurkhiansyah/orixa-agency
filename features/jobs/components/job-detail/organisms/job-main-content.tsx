import { Job } from '@/types';
import { SectionWrapper } from '../molecules/section-wrapper';
import { Info, ClipboardList, PenTool, MapPin, Timer, Gift, Calendar, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface JobMainContentProps {
  job: Job;
}

export function JobMainContent({ job }: JobMainContentProps) {
  const isVisit = job.job_type === 'VISIT';

  return (
    <div className="lg:col-span-8 space-y-6">
      <SectionWrapper 
        icon={Info} 
        title="Deskripsi Kampanye" 
        iconBg="bg-primary/10 text-primary"
      >
        <div className="p-6 rounded-2xl bg-white dark:bg-white/5 border border-slate-200/60 dark:border-white/10 shadow-sm prose prose-slate dark:prose-invert max-w-none">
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
        <div className="p-6 rounded-2xl bg-white dark:bg-white/5 border border-slate-200/60 dark:border-white/10 shadow-sm">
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
        <div className="p-6 rounded-2xl bg-white dark:bg-white/5 border border-slate-200/60 dark:border-white/10 shadow-sm flex flex-wrap gap-2">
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
            { label: 'Tahap Registrasi', start: job.registration_start_date, end: job.registration_end_date, iconBg: 'bg-blue-500/10', iconColor: 'text-blue-500', accent: 'bg-blue-500' },
            { label: 'Tahap Campaign', start: job.campaign_start_date, end: job.campaign_end_date, iconBg: 'bg-emerald-500/10', iconColor: 'text-emerald-500', accent: 'bg-emerald-500' },
            { label: 'Tahap Posting', start: job.post_start_date, end: job.post_end_date, iconBg: 'bg-amber-500/10', iconColor: 'text-amber-500', accent: 'bg-amber-500' },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-2xl bg-white dark:bg-white/5 border border-slate-200/60 dark:border-white/10 shadow-sm flex flex-col gap-5 relative overflow-hidden group hover:shadow-md hover:border-slate-300 dark:hover:border-white/20 transition-all">
              {/* Accent top border */}
              <div className={cn("absolute top-0 left-0 right-0 h-1 opacity-80", item.accent)} />
               
              <div className="flex items-center gap-3">
                <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0", item.iconBg)}>
                   <Calendar className={cn("w-5 h-5", item.iconColor)} />
                </div>
                <span className="text-xs font-black uppercase tracking-widest text-slate-800 dark:text-slate-200">
                  {item.label}
                </span>
              </div>
               
              <div className="flex flex-col gap-2 mt-auto">
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-100 dark:border-white/5 group-hover:bg-slate-100/50 dark:group-hover:bg-white/[0.04] transition-colors">
                  <div className="flex flex-col">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Mulai</span>
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      {item.start ? new Date(item.start).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) : 'TBA'}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-300 dark:text-slate-500 mx-2 shrink-0" />
                  <div className="flex flex-col text-right">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Selesai</span>
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      {item.end ? new Date(item.end).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) : 'TBA'}
                    </span>
                  </div>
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
        <div className="p-6 rounded-2xl bg-white dark:bg-white/5 border border-slate-200/60 dark:border-white/10 shadow-sm prose prose-slate dark:prose-invert max-w-none">
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium text-sm whitespace-pre-wrap">
            {job.caption_rules || 'Gunakan gaya bahasa natural yang sesuai dengan persona Anda.'}
          </p>
        </div>
      </SectionWrapper>




    </div>
  );
}
