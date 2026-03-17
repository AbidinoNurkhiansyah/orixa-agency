'use client';

import React, { useState } from "react";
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
import { Megaphone, MapPin, Globe, Instagram, Video, Youtube, ShoppingBag, Clock, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { JobFormValues } from "@/features/jobs/schemas/job-schema";

const SOCIAL_GROUPS = [
  {
    platform: 'Instagram',
    icon: Instagram,
    color: 'bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500',
    types: [
      { id: 'instagram_reels', label: 'Reels' },
      { id: 'instagram_story', label: 'Story' },
      { id: 'instagram_post', label: 'Post' },
    ]
  },
  {
    platform: 'TikTok',
    icon: Video,
    color: 'bg-slate-900',
    types: [
      { id: 'tiktok_video', label: 'Video' },
      { id: 'tiktok_story', label: 'Story' },
    ]
  },
  {
    platform: 'YouTube',
    icon: Youtube,
    color: 'bg-[#FF0000]',
    types: [
      { id: 'youtube_short', label: 'Short' },
      { id: 'youtube_video', label: 'Video' },
    ]
  },
  {
    platform: 'X / Twitter',
    icon: Globe,
    color: 'bg-black',
    types: [
      { id: 'x_post', label: 'Post' },
    ]
  },
  {
    platform: 'Facebook',
    icon: Globe,
    color: 'bg-[#1877F2]',
    types: [
      { id: 'facebook_post', label: 'Post' },
      { id: 'facebook_story', label: 'Story' },
    ]
  },
  {
    platform: 'Shopee',
    icon: ShoppingBag,
    color: 'bg-[#EE4D2D]',
    types: [
      { id: 'shopee_video', label: 'Shopee Video' },
    ]
  },
];

export function StepBasicInfo() {
  const form = useFormContext<JobFormValues>();
  const jobType = form.watch('job_type');

  const [tempLoc, setTempLoc] = useState('');
  const [tempTime, setTempTime] = useState('');

  const handleAddVisit = () => {
    if (!tempLoc || !tempTime) return;
    const currentLocs = form.getValues('location') || [];
    const currentTimes = form.getValues('visit_time') || [];
    
    form.setValue('location', [...currentLocs, tempLoc]);
    form.setValue('visit_time', [...currentTimes, tempTime.replace('T', ' ')]);
    
    setTempLoc('');
    setTempTime('');
  };

  const handleRemoveVisit = (index: number) => {
    const currentLocs = form.getValues('location') || [];
    const currentTimes = form.getValues('visit_time') || [];
    
    form.setValue('location', currentLocs.filter((_, i) => i !== index));
    form.setValue('visit_time', currentTimes.filter((_, i) => i !== index));
  };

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

      <div className="grid grid-cols-1 gap-2">
        {/* Title */}
        <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem className="space-y-2">
                <FormLabel className="text-xs font-bold tracking-widest uppercase opacity-70">Judul Project</FormLabel>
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

      {/* Job Type */}
      <FormField
        control={form.control}
        name="job_type"
        render={({ field }) => (
          <FormItem className="space-y-2">
            <FormLabel className="text-xs font-bold tracking-widest uppercase opacity-70">Pilih Tipe Campaign</FormLabel>
            <div className="grid grid-cols-2 gap-2 sm:gap-4">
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
            </div>
            <FormMessage />
          </FormItem>
        )}
      />

       {/* Visit Info (Conditional) */}
       {(jobType === 'VISIT') && (
        <div className="pt-6 mt-6 border-t border-slate-200 dark:border-white/10 space-y-6 animate-in fade-in zoom-in-95 duration-300">
           <div className="flex items-center gap-2 mb-4">
              <MapPin className="w-5 h-5 text-primary" />
              <div>
                <h4 className="text-sm font-black uppercase tracking-widest text-slate-900 dark:text-white">Informasi Visit</h4>
                <p className="text-[10px] text-slate-500">Detail lokasi dan waktu kunjungan</p>
              </div>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="location"
                  render={() => {
                    const locations = form.watch('location') || [];
                    const times = form.watch('visit_time') || [];

                    return (
                        <FormItem className="md:col-span-2">
                            <FormLabel className="text-sm font-bold text-slate-900 dark:text-white">
                                Jadwal & Lokasi Visit
                            </FormLabel>
                            <p className="text-xs text-slate-500 mb-2">
                                Tambahkan lokasi beserta waktu visit secara bersamaan agar jelas keterkaitannya.
                            </p>
                            <FormControl>
                                <div className="space-y-3">
                                    {/* Mapped Pairs */}
                                    {locations.map((loc, i) => (
                                        <div key={i} className="flex justify-between items-center p-4 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl animate-in fade-in slide-in-from-top-2 duration-200">
                                            <div className="space-y-1">
                                                <div className="flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-slate-200">
                                                    <MapPin className="w-4 h-4 text-slate-400 shrink-0" /> <span>{loc}</span>
                                                </div>
                                                <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                                                    <Clock className="w-4 h-4 text-slate-400 shrink-0" /> <span>{times[i] || 'Waktu tidak ditentukan'}</span>
                                                </div>
                                            </div>
                                            <Button 
                                                variant="ghost" 
                                                size="sm" 
                                                onClick={() => handleRemoveVisit(i)} 
                                                className="text-rose-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10 shrink-0"
                                            >
                                                Hapus
                                            </Button>
                                        </div>
                                    ))}

                                    {/* Pair Input Maker */}
                                    <div className="flex flex-col sm:flex-row gap-2 mt-4">
                                        <Input 
                                            placeholder="Ketik detail lokasi (cth: Orixa Studio...)" 
                                            value={tempLoc}
                                            onChange={(e) => setTempLoc(e.target.value)}
                                            className="flex-1 bg-white dark:bg-black/20 h-12"
                                        />
                                        <Input 
                                            type="datetime-local" 
                                            value={tempTime}
                                            onChange={(e) => setTempTime(e.target.value)}
                                            className="sm:w-[200px] bg-white dark:bg-black/20 h-12"
                                        />
                                        <Button 
                                            type="button" 
                                            onClick={handleAddVisit}
                                            disabled={!tempLoc || !tempTime}
                                            className="h-12 w-full sm:w-auto font-bold"
                                        >
                                            Tambah Visit
                                        </Button>
                                    </div>
                                </div>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )
                  }}
                />

                <FormField
                  control={form.control}
                  name="talent_domicile"
                  render={({ field }) => {
                    const doms = field.value || [];
                    return (
                    <FormItem className="md:col-span-2 mt-4">
                    <FormLabel className="text-sm font-bold text-slate-900 dark:text-white">Domisili Talent</FormLabel>
                    <p className="text-xs text-slate-500 mb-2">
                        Ketik dan tekan Enter atau pisahkan dengan koma
                    </p>
                    <FormControl>
                        <div className="min-h-12 p-2 bg-white dark:bg-black/20 border rounded-xl flex flex-wrap gap-2 items-center focus-within:ring-1 focus-within:border-primary transition-all">
                            {doms.map((dom, i) => (
                              <Badge key={i} variant="secondary" className="px-3 py-1.5 rounded-lg flex items-center gap-1 animate-in zoom-in-50 text-xs shadow-sm">
                                {dom}
                                <button type="button" onClick={() => field.onChange(doms.filter((_, idx) => idx !== i))} className="hover:text-rose-500 ml-1">
                                  <X className="w-3 h-3" />
                                </button>
                              </Badge>
                            ))}
                            <input 
                              type="text" 
                              placeholder={doms.length === 0 ? "cth: Jakarta, Bandung..." : ""}
                              className="flex-1 min-w-[120px] bg-transparent border-none outline-none text-sm font-medium px-2"
                              onKeyDown={(e) => {
                                if (e.key === ',' || e.key === 'Enter') {
                                  e.preventDefault();
                                  const val = e.currentTarget.value.trim().replace(/,$/, '');
                                  if (val && !doms.includes(val)) {
                                    field.onChange([...doms, val]);
                                    e.currentTarget.value = '';
                                  }
                                } else if (e.key === 'Backspace' && !e.currentTarget.value && doms.length > 0) {
                                  field.onChange(doms.slice(0, -1));
                                }
                              }}
                            />
                        </div>
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                  )}}
                />
           </div>
        </div>
       )}

      {/* Platforms */}
      <FormField
        control={form.control}
        name="social_media"
        render={({ field }) => (
          <FormItem className="space-y-4">
            <FormLabel className="text-xs font-bold tracking-widest uppercase opacity-70">
              Platform & Tipe Konten (Matching dengan Profil Talent)
            </FormLabel>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SOCIAL_GROUPS.map((group) => {
                const Icon = group.icon;
                const isAnySelected = group.types.some(t => field.value?.includes(t.id));
                
                return (
                  <div 
                    key={group.platform}
                    className={cn(
                      "flex flex-col rounded-2xl border-2 transition-all duration-300 overflow-hidden bg-white dark:bg-white/5",
                      isAnySelected 
                        ? "border-primary/20 bg-primary/5 dark:bg-primary/5" 
                        : "border-slate-100 dark:border-white/5"
                    )}
                  >
                    {/* Group Header */}
                    <div className="p-4 flex items-center gap-3 border-b border-slate-100 dark:border-white/5 bg-slate-50/50 dark:bg-white/[0.02]">
                      <div className={cn("p-2 rounded-xl text-white shadow-sm", group.color)}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="font-black text-sm tracking-tight text-slate-900 dark:text-white uppercase">
                        {group.platform}
                      </span>
                    </div>
                    
                    {/* Content Types */}
                    <div className="p-4 flex flex-wrap gap-2">
                      {group.types.map((type) => {
                        const isSelected = field.value?.includes(type.id);
                        return (
                          <button
                            key={type.id}
                            type="button"
                            onClick={() => togglePlatform(type.id)}
                            className={cn(
                              "px-4 py-2 rounded-lg text-xs font-bold transition-all border-2 select-none cursor-pointer",
                              isSelected
                                ? "bg-slate-900 border-slate-900 text-white shadow-md dark:bg-white dark:border-white dark:text-slate-900"
                                : "bg-white dark:bg-white/5 border-slate-100 dark:border-white/10 text-slate-500 hover:border-primary/30 hover:text-primary"
                            )}
                          >
                            {type.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
