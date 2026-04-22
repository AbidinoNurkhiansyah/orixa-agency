import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Job } from "@/types";
import { Globe, Instagram, Video, Youtube, MapPin, Laptop } from "lucide-react";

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
  const isVisit = job.job_type === "VISIT";

  return (
    <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-[#0a0a0f] border border-slate-200 dark:border-white/10 p-8 md:p-10 shadow-sm">
      <div className="relative z-10 flex flex-col space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <Badge className="bg-primary/10 hover:bg-primary/20 text-primary border-transparent font-bold tracking-widest px-3 py-1.5 rounded-lg text-[10px] uppercase shadow-none">
            {job.status}
          </Badge>

          <Badge
            variant="outline"
            className={cn(
              "font-bold tracking-widest px-3 py-1.5 rounded-lg text-[10px] uppercase border-slate-200 dark:border-white/10 shadow-none flex items-center gap-1.5",
              isVisit
                ? "text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-500/10"
                : "text-purple-600 bg-purple-50 dark:text-purple-400 dark:bg-purple-500/10",
            )}
          >
            {isVisit ? (
              <MapPin className="w-3 h-3" />
            ) : (
              <Laptop className="w-3 h-3" />
            )}
            {isVisit ? "Visit Project" : "Remote Project"}
          </Badge>

          <span className="text-[11px] font-bold font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-auto bg-slate-50 dark:bg-white/5 px-3 py-1 rounded-md border border-slate-100 dark:border-white/5">
            ID: {job.job_id}
          </span>
        </div>

        <h1 className="text-xl md:text-3xl font-black tracking-tight leading-tight md:leading-[1.1] text-slate-900 dark:text-white max-w-4xl">
          {job.title}
        </h1>

        <div className="flex flex-wrap items-center gap-2 pt-2">
          {(job.social_media || []).map((sm) => {
            const Icon = PLATFORM_ICONS[sm] || Globe;
            return (
              <Badge
                key={sm}
                variant="outline"
                className="bg-slate-50 hover:bg-slate-100 dark:bg-white/5 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300 gap-2 px-3 py-1.5 rounded-lg font-semibold border-slate-200 dark:border-white/10 transition-colors shadow-none cursor-default"
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="text-[11px] tracking-wide capitalize">
                  {sm.split("_").join(" ")}
                </span>
              </Badge>
            );
          })}
        </div>
      </div>
    </div>
  );
}
