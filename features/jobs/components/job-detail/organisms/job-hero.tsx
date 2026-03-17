import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Job } from '@/types';
import { Globe, Instagram, Video, Youtube } from 'lucide-react';

interface JobHeroProps {
  job: Job;
}

const PLATFORM_ICONS: Record<string, any> = {
  instagram_reels: Instagram,
  instagram_story: Instagram,
  instagram_post: Instagram,
  tiktok_video: Video,
  tiktok_story: Video,
  youtube_short: Youtube,
  youtube_video: Youtube,
};

export function JobHero({ job }: JobHeroProps) {
  const isVisit = job.job_type === 'VISIT';

  return (
    <div className="relative overflow-hidden rounded-2xl bg-slate-900 dark:bg-white/5 p-8 md:p-12 text-white">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/20 to-transparent blur-3xl -z-0" />
      <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-gradient-to-tr from-blue-600/10 to-transparent blur-2xl -z-0" />
      
      <div className="relative z-10 space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <Badge className="bg-primary/20 hover:bg-primary/30 text-primary border-primary/30 font-black tracking-widest px-4 py-1.5 rounded-2xl text-[10px] uppercase backdrop-blur-md">
            {job.status}
          </Badge>
          <Badge variant="outline" className={cn(
             "font-black tracking-widest px-4 py-1.5 rounded-2xl text-[10px] uppercase border-white/20 text-white/80 backdrop-blur-md",
             isVisit ? "bg-blue-500/10" : "bg-purple-500/10"
          )}>
             {isVisit ? '📍 Visit Project' : '🌐 Remote Project'}
          </Badge>
          <span className="text-[10px] font-black font-mono text-white/40 uppercase tracking-widest ml-auto">PROJECT #{job.job_id}</span>
        </div>

        <h1 className="text-2xl md:text-4xl font-black tracking-tight leading-[0.9] text-white max-w-4xl">
          {job.title}
        </h1>

        <div className="flex flex-wrap gap-2">
            {(job.social_media || []).map((sm) => {
              const Icon = PLATFORM_ICONS[sm] || Globe;
              return (
                <Badge key={sm} variant="secondary" className="bg-white/5 hover:bg-white/10 text-white/70 gap-2 px-4 py-2 rounded-2xl font-bold border border-white/10 transition-colors backdrop-blur-sm">
                  <Icon className="w-4 h-4" />
                  <span className="text-[11px] font-bold tracking-tight capitalize">
                    {sm.split('_').join(' ')}
                  </span>
                </Badge>
              );
            })}
        </div>
      </div>
    </div>
  );
}
