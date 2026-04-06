"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { TalentSocialMedia } from "@/types";
import { cn } from "@/lib/utils";
import {
  ExternalLink,
  Users,
  Heart,
  MessageCircle,
  Eye,
  ImageIcon,
  ChevronDown,
} from "lucide-react";
import { PlatformIcon, platformBg, platformLabel } from "./platform-utils";

const STATS_CONFIG = [
  { icon: Users, label: "Followers", key: "followers_count" as const },
  { icon: Heart, label: "Avg Likes", key: "avg_likes" as const },
  { icon: MessageCircle, label: "Avg Comments", key: "avg_comments" as const },
  { icon: Eye, label: "Avg Views", key: "avg_views" as const },
  { icon: null, label: "Eng. Rate", key: "engagement_rate" as const, isRate: true },
];

interface SocialAccordionProps {
  socialMedia: TalentSocialMedia[];
  expandedIndex: number | null;
  onToggle: (index: number | null) => void;
}

export const SocialAccordion = ({
  socialMedia,
  expandedIndex,
  onToggle,
}: SocialAccordionProps) => (
  <div className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl overflow-hidden">
    <div className="px-5 py-4 border-b border-slate-100 dark:border-white/5">
      <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
        Connected Platforms
      </h3>
    </div>

    <div className="p-4 flex flex-col gap-3">
      {socialMedia.map((social, index) => {
        const isExpanded = expandedIndex === index;

        return (
          <div
            key={social.social_media_id}
            className={cn(
              "rounded-xl border transition-all duration-200 overflow-hidden",
              isExpanded
                ? "border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03]"
                : "border-slate-100 dark:border-white/5 hover:border-slate-200 dark:hover:border-white/10",
            )}
          >
            {/* Header */}
            <div
              onClick={() => onToggle(isExpanded ? null : index)}
              className="flex items-center justify-between p-3.5 cursor-pointer select-none"
            >
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center",
                    platformBg(social.platform),
                  )}
                >
                  <PlatformIcon platform={social.platform} className="w-3.5 h-3.5" />
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-sm text-slate-900 dark:text-white">
                    {platformLabel(social.platform)}
                  </span>
                  <span className="text-[11px] text-slate-500">
                    @{social.username}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {!isExpanded && (
                  <div className="hidden sm:flex items-center gap-2">
                    {social.followers_count > 0 && (
                      <span className="text-[10px] font-bold text-slate-500 bg-slate-50 dark:bg-white/5 px-2 py-0.5 rounded-2xl">
                        {new Intl.NumberFormat("id-ID", { notation: "compact" }).format(social.followers_count)} followers
                      </span>
                    )}
                    {(social.engagement_rate ?? 0) > 0 && (
                      <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 rounded-2xl">
                        {social.engagement_rate}% ER
                      </span>
                    )}
                  </div>
                )}
                <div className={cn("p-1 rounded-md text-slate-400 transition-transform duration-200", isExpanded && "rotate-180")}>
                  <ChevronDown className="w-4 h-4" />
                </div>
              </div>
            </div>

            {/* Content */}
            <AnimatePresence initial={false}>
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2, ease: "easeInOut" }}
                >
                  <div className="px-3.5 pb-3.5 pt-0 border-t border-slate-100 dark:border-white/5">
                    {social.link && (
                      <div className="mt-3 mb-3">
                        <a
                          href={social.link}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-primary transition-colors"
                        >
                          <ExternalLink className="w-3 h-3" />
                          Visit Profile
                        </a>
                      </div>
                    )}

                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                      {STATS_CONFIG.map((stat, i) => {
                        const val = social[stat.key];
                        return (
                          <div key={i} className="text-center bg-slate-50 dark:bg-white/5 py-3 px-2 rounded-2xl">
                            {stat.icon && <stat.icon className="w-3.5 h-3.5 text-slate-400 mx-auto mb-1" />}
                            <p className="text-[10px] font-semibold text-slate-400 uppercase mb-0.5">{stat.label}</p>
                            <p className={cn("text-sm font-bold", stat.isRate ? "text-emerald-600 dark:text-emerald-400" : "text-slate-800 dark:text-slate-200")}>
                              {stat.isRate
                                ? val ? `${val}%` : "-"
                                : val ? new Intl.NumberFormat("id-ID", { notation: "compact" }).format(Number(val)) : "-"}
                            </p>
                          </div>
                        );
                      })}
                    </div>

                    {social.performance_screenshot_path && (
                      <div className="mt-3 pt-3 border-t border-slate-100 dark:border-white/5 flex justify-end">
                        <a
                          href={`http://localhost:8000/storage/${social.performance_screenshot_path.replace("public/", "")}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-primary transition-colors"
                        >
                          <ImageIcon className="w-3.5 h-3.5" />
                          View Performance Screenshot
                        </a>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  </div>
);
