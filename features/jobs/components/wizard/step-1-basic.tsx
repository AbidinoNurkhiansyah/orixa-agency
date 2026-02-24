'use client';

import { useFormContext } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Megaphone, MapPin, Globe, DollarSign, Instagram, Video, Youtube, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";
import { JobFormValues } from "@/features/jobs/schemas/job-schema";

const SOCIAL_PLATFORMS = [
  { id: 'instagram_reels', label: 'Instagram Reels', icon: Instagram },
  { id: 'instagram_story', label: 'Instagram Story', icon: Instagram },
  { id: 'instagram_post', label: 'Instagram Post', icon: Instagram },
  { id: 'tiktok_video', label: 'TikTok Video', icon: Video },
  { id: 'tiktok_story', label: 'TikTok Story', icon: Video },
  { id: 'youtube_short', label: 'YouTube Short', icon: Youtube },
  { id: 'youtube_video', label: 'YouTube Video', icon: Youtube },
  { id: 'shopee_video', label: 'Shopee Video', icon: ShoppingBag },
];

export function StepBasicInfo() {
  const form = useFormContext<JobFormValues>();

  const togglePlatform = (platformId: string) => {
    const current = form.getValues('social_media') || [];
    if (current.includes(platformId)) {
      form.setValue('social_media', current.filter(id => id !== platformId));
    } else {
      form.setValue('social_media', [...current, platformId]);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-500">
      <div className="space-y-2">
        <h3 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-3">
          <Globe className="w-6 h-6 text-primary" />
          Informasi Dasar
        </h3>
        <p className="text-slate-500 dark:text-slate-400">
          Tentukan tipe campaign, platform, dan anggaran dasar project Anda.
        </p>
      </div>

      {/* Job Type */}
      <FormField
        control={form.control}
        name="job_type"
        render={({ field }) => (
          <FormItem className="space-y-4">
            <FormLabel className="text-xs font-black tracking-widest uppercase opacity-70">Pilih Tipe Campaign</FormLabel>
            <div className="grid grid-cols-3 gap-2 sm:gap-4">
              <Button
                type="button"
                variant={field.value === 'NON_VISIT' ? 'default' : 'outline'}
                onClick={() => form.setValue('job_type', 'NON_VISIT')}
                className={cn(
                  "h-24 rounded-2xl font-bold transition-all relative overflow-hidden group border-2 cursor-pointer",
                  field.value === 'NON_VISIT' 
                    ? "border-primary shadow-lg shadow-primary/25 scale-[1.02] bg-primary hover:bg-primary" 
                    : "border-slate-200 dark:border-white/10 hover:border-primary/50 hover:bg-slate-50 dark:hover:bg-white/5"
                )}
              >
                 <div className="flex flex-col items-center gap-2 relative z-10">
                    <Megaphone className={cn("w-6 h-6 transition-colors", field.value === 'NON_VISIT' ? "text-white dark:text-white" : "text-slate-400 group-hover:text-primary")} />
                    <span className={cn("text-[10px] sm:text-xs text-center leading-tight", field.value === 'NON_VISIT' ? "text-white dark:text-white" : "text-slate-700 dark:text-slate-300")}>Non-Visit</span>
                 </div>
              </Button>
              <Button
                type="button"
                variant={field.value === 'VISIT' ? 'default' : 'outline'}
                onClick={() => form.setValue('job_type', 'VISIT')}
                className={cn(
                  "h-24 rounded-2xl font-bold transition-all relative overflow-hidden group border-2 cursor-pointer",
                  field.value === 'VISIT' 
                    ? "border-primary shadow-lg shadow-primary/25 scale-[1.02] bg-primary hover:bg-primary" 
                    : "border-slate-200 dark:border-white/10 hover:border-primary/50 hover:bg-slate-50 dark:hover:bg-white/5"
                )}
              >
                <div className="flex flex-col items-center gap-2 relative z-10">
                    <MapPin className={cn("w-6 h-6 transition-colors", field.value === 'VISIT' ? "text-white dark:text-white" : "text-slate-400 group-hover:text-primary")} />
                    <span className={cn("text-[10px] sm:text-xs text-center leading-tight", field.value === 'VISIT' ? "text-white dark:text-white" : "text-slate-700 dark:text-slate-300")}>Visit</span>
                 </div>
              </Button>
              <Button
                type="button"
                variant={field.value === 'HYBRID' ? 'default' : 'outline'}
                onClick={() => form.setValue('job_type', 'HYBRID')}
                className={cn(
                  "h-24 rounded-2xl font-bold transition-all relative overflow-hidden group border-2 cursor-pointer",
                  field.value === 'HYBRID' 
                    ? "border-primary shadow-lg shadow-primary/25 scale-[1.02] bg-primary hover:bg-primary" 
                    : "border-slate-200 dark:border-white/10 hover:border-primary/50 hover:bg-slate-50 dark:hover:bg-white/5"
                )}
              >
                <div className="flex flex-col items-center gap-2 relative z-10">
                    <MapPin className={cn("w-6 h-6 transition-colors", field.value === 'HYBRID' ? "text-white dark:text-white" : "text-slate-400 group-hover:text-primary")} />
                    <span className={cn("text-[10px] sm:text-xs text-center leading-tight", field.value === 'HYBRID' ? "text-white dark:text-white" : "text-slate-700 dark:text-slate-300")}>Hybrid</span>
                 </div>
              </Button>
            </div>
            <FormMessage />
          </FormItem>
        )}
      />

      {/* Platforms */}
      <FormField
        control={form.control}
        name="social_media"
        render={({ field }) => (
          <FormItem className="space-y-2">
            <FormLabel className="text-xs font-bold tracking-widest opacity-70">Platform Sosmed (Bisa Pilih Lebih dari 1)</FormLabel>
            <div className="flex flex-wrap gap-3">
              {SOCIAL_PLATFORMS.map((platform) => {
                const Icon = platform.icon;
                const isSelected = field.value?.includes(platform.id);
                return (
                  <div
                    key={platform.id}
                    onClick={() => togglePlatform(platform.id)}
                    className={cn(
                      "group cursor-pointer flex items-center gap-3 px-5 py-3 rounded-xl border-2 transition-all duration-200 select-none",
                      isSelected 
                        ? "bg-slate-900 border-slate-900 text-white shadow-lg shadow-slate-900/20 dark:bg-white dark:border-white dark:text-slate-900" 
                        : "bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-500 hover:border-primary/50 hover:text-primary"
                    )}
                  >
                    <Icon className={cn("w-4 h-4", isSelected ? "text-white dark:text-slate-900" : "text-slate-400 group-hover:text-primary")} />
                    <span className="text-xs font-bold">{platform.label}</span>
                  </div>
                );
              })}
            </div>
            <FormMessage />
          </FormItem>
        )}
      />

      <div className="grid grid-cols-1 gap-6">
        {/* Title */}
        <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem className="space-y-3">
                <FormLabel className="text-xs font-black tracking-widest uppercase opacity-70">Judul Project</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="cth: Campaign Launch Orixa Skin Care - Batch 1" 
                    className="h-14 bg-white dark:bg-white/5 border-2 border-slate-200 dark:border-white/10 rounded-2xl px-6 focus:border-primary font-medium text-base transition-all"
                    {...field} 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
      </div>
    </div>
  );
}
