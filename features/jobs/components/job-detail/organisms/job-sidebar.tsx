import { Job } from "@/types";
import { SidebarStat } from "../molecules/sidebar-stat";
import {
  Target,
  Briefcase,
  Users,
  Globe,
  User,
  Link as LinkIcon,
  MapPin,
  Timer,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface JobSidebarProps {
  job: Job;
  role: "ADMIN" | "TALENT" | "AGENCY";
}

export function JobSidebar({ job, role }: JobSidebarProps) {
  const isVisit = job.job_type === "VISIT";

  return (
    <div className="lg:col-span-4 space-y-5">
      {/* Visit Information (Now in Sidebar) */}
      {isVisit && (
        <div className="p-6 rounded-2xl bg-white dark:bg-white/5 border border-slate-200/60 dark:border-white/10 shadow-sm space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-rose-500/10 flex items-center justify-center">
              <MapPin className="w-5 h-5 text-rose-500" />
            </div>
            <h4 className="text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white">
              Info Visit
            </h4>
          </div>

          <div className="space-y-6">
            {(() => {
              const locations = job.location || [];
              const times = job.visit_time || [];
              const maxLen = Math.max(locations.length, times.length);

              if (maxLen === 0) {
                return (
                  <>
                    <SidebarStat
                      label="Lokasi Visit"
                      value="TBA"
                      icon={MapPin}
                    />
                    <SidebarStat
                      label="Jadwal Visit"
                      value="TBA"
                      icon={Timer}
                    />
                  </>
                );
              }

              return Array.from({ length: maxLen }).map((_, i) => (
                <div key={i} className="space-y-4 p-4 rounded-2xl bg-slate-50 dark:bg-black/20 border border-slate-100 dark:border-white/5">
                  {maxLen > 1 && (
                    <p className="text-[9px] font-black uppercase tracking-widest text-primary/60 border-b border-primary/10 pb-2 mb-2">
                      Visit {i + 1}
                    </p>
                  )}
                  <div className="space-y-3">
                    <SidebarStat
                      label="Lokasi"
                      value={locations[i] || "TBA"}
                      icon={MapPin}
                    />
                    <SidebarStat
                      label="Jadwal"
                      value={times[i] || "TBA"}
                      icon={Timer}
                    />
                  </div>
                </div>
              ));
            })()}

            <div className="pt-2">
              <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 leading-none mb-3">
                Domisili Talent
              </p>
              <div className="flex flex-wrap gap-2">
                {(job.talent_domicile || []).map((dom) => (
                  <Badge
                    key={dom}
                    className="bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 border-none py-1 px-3 rounded-xl font-bold text-[10px] shadow-sm uppercase tracking-tighter"
                  >
                    {dom}
                  </Badge>
                ))}
                {(job.talent_domicile || []).length === 0 && (
                  <span className="text-slate-400 font-bold italic text-[11px]">
                    Semua wilayah
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Targeting Criteria */}
      <div className="p-6 rounded-2xl bg-white dark:bg-white/5 border border-slate-200/60 dark:border-white/10 shadow-sm space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center">
            <Target className="w-5 h-5 text-primary" />
          </div>
          <h4 className="text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white">
            Kriteria Influencer
          </h4>
        </div>

        <div className="space-y-6">
          <SidebarStat
            label="Main Niche"
            value={job.niche || "General"}
            icon={Briefcase}
          />
          <SidebarStat
            label="Gender Target"
            value={
              (() => {
                const target = job.gender_target?.toLowerCase() || "all";
                const labels: Record<string, string> = {
                  male: "Male",
                  female: "Female",
                  female_hijab: "Female (Hijab)",
                  female_non_hijab: "Female (Non-Hijab)",
                  all: "Any / All",
                };
                return labels[target] || "Any / All";
              })()
            }
            icon={Users}
          />
          <SidebarStat
            label="Age Range"
            value={job.age_min ? `${job.age_min} - ${job.age_max} Yr` : "Open"}
            icon={User}
          />

          <div className="pt-2">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">
              Tier Required
            </p>
            <div className="space-y-2">
              {job.influencer_categories &&
              job.influencer_categories.length > 0 ? (
                job.influencer_categories.map((cat, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center p-2 rounded-lg bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10"
                  >
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      {cat.name}
                    </span>
                    <Badge
                      variant="outline"
                      className="text-[10px] font-mono border-primary/20 text-primary"
                    >
                      x{cat.count}
                    </Badge>
                  </div>
                ))
              ) : (
                <span className="text-xs font-bold text-slate-400 italic">
                  Target Followers: {(job.min_followers || 0).toLocaleString()}+
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Related Links */}
      <div className="space-y-3">
        <h4 className="text-[10px] font-bold tracking-widest text-slate-400 px-1 uppercase">
          Link Referensi
        </h4>
        <div className="space-y-2">
          {(job.related_links || []).map((link, i) => (
            <a
              key={i}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3.5 rounded-xl bg-white dark:bg-white/5 border border-slate-200/60 dark:border-white/10 shadow-sm hover:border-primary/50 hover:shadow-md transition-all group overflow-hidden"
            >
              <LinkIcon className="w-4 h-4 text-slate-300 group-hover:text-primary transition-colors shrink-0" />
              <span className="text-xs font-bold text-slate-600 dark:text-slate-400 truncate">
                {link.url}
              </span>
            </a>
          ))}
          {(job.related_links || []).length === 0 && (
            <div className="p-6 rounded-xl border border-dashed border-slate-200/60 dark:border-white/5 flex items-center justify-center bg-slate-50/50 dark:bg-white/[0.02]">
              <p className="text-xs font-bold text-slate-400 italic">
                No resources attached
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
