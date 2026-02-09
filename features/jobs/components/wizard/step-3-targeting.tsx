'use client';

import { useFormContext } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, MapPin, Clock, UserCircle2, Users2 } from "lucide-react";
import { JobFormValues } from "@/features/jobs/schemas/job-schema";
import { cn } from "@/lib/utils";

import { useQuery } from '@tanstack/react-query';
import { nicheService } from '@/services/niche-service';
import { Loader2 } from 'lucide-react';

export function StepTargeting() {
  const form = useFormContext<JobFormValues>();
  const jobType = form.watch('job_type');

  const { data: niches, isLoading: isLoadingNiches } = useQuery({
    queryKey: ['niches'],
    queryFn: () => nicheService.getAll(),
  });

  const toggleNiche = (nicheValue: string) => {
    const currentNiches = form.getValues('niche')?.split(', ').filter(Boolean) || [];
    if (currentNiches.includes(nicheValue)) {
      const updated = currentNiches.filter(n => n !== nicheValue);
      form.setValue('niche', updated.join(', '));
    } else {
      form.setValue('niche', [...currentNiches, nicheValue].join(', '));
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
      <div className="space-y-2">
        <h3 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-3">
          <Users className="w-6 h-6 text-primary" />
          Kriteria & Targeting
        </h3>
        <p className="text-slate-500 dark:text-slate-400">
          Tentukan siapa influence yang cocok untuk campaign ini.
        </p>
      </div>

      {/* Influencer Criteria */}
      <div className="p-6 md:p-8 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 space-y-4">
        <h4 className="text-sm font-black uppercase tracking-widest text-slate-400">Demografi Talent</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <FormField
            control={form.control}
            name="niche"
            render={({ field }) => {
              const selectedNiches = field.value?.split(', ').filter(Boolean) || [];
              return (
                <FormItem className="md:col-span-2">
                  <FormLabel className="text-xs font-bold tracking-wide text-slate-500">Minat Niche (Bisa Pilih Beberapa)</FormLabel>
                  <div className="flex flex-wrap gap-2">
                    {isLoadingNiches ? (
                      <div className="flex items-center gap-2 text-slate-400 text-xs font-medium animate-pulse">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Memuat kategori niche...
                      </div>
                    ) : niches && niches.length > 0 ? (
                      niches.map((niche) => {
                        const isSelected = selectedNiches.includes(niche.name);
                        return (
                          <div
                            key={niche.niche_id}
                            onClick={() => toggleNiche(niche.name)}
                            className={cn(
                              "group cursor-pointer flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 transition-all duration-200 select-none text-sm font-bold",
                              isSelected 
                                ? "bg-primary border-primary text-white shadow-md shadow-primary/20" 
                                : "bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-primary/50 hover:text-primary"
                            )}
                          >
                            {niche.name}
                          </div>
                        );
                      })
                    ) : (
                      <div className="text-slate-400 text-xs italic py-2">
                        Tidak ada kategori niche yang tersedia.
                      </div>
                    )}
                  </div>
                  <FormMessage />
                </FormItem>
              );
            }}
          />

           <div className="space-y-4">
            <FormLabel className="text-xs font-bold uppercase tracking-wide text-slate-500">Rentang Usia</FormLabel>
            <div className="flex gap-3 items-center">
              <FormField control={form.control} name="age_min" render={({ field }) => (
                <FormItem className="flex-1">
                  <FormControl>
                    <Input type="number" placeholder="Min" className="h-12 bg-white dark:bg-black/20 rounded-xl text-center" {...field} onChange={e => field.onChange(Number(e.target.value))} />
                  </FormControl>
                </FormItem>
              )} />
              <span className="font-bold text-slate-300">-</span>
              <FormField control={form.control} name="age_max" render={({ field }) => (
                <FormItem className="flex-1">
                  <FormControl>
                    <Input type="number" placeholder="Max" className="h-12 bg-white dark:bg-black/20 rounded-xl text-center" {...field} onChange={e => field.onChange(Number(e.target.value))} />
                  </FormControl>
                </FormItem>
              )} />
            </div>
           </div>

           <FormField
            control={form.control}
            name="min_followers"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs font-bold uppercase tracking-wide text-slate-500">Min. Followers</FormLabel>
                <FormControl>
                  <div className="relative group">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-slate-100 dark:bg-white/10 rounded-lg text-slate-500 font-bold text-lg pointer-events-none">
                      ≥
                    </div>
                    <Input 
                      type="text" 
                      placeholder="cth: 10.000" 
                      className="h-12 pl-14 bg-white dark:bg-black/20 border-2 border-slate-100 dark:border-white/5 rounded-xl font-mono font-bold text-base focus:border-primary transition-all" 
                      value={field.value ? Number(field.value).toLocaleString('id-ID') : ''}
                      onChange={(e) => {
                        const val = e.target.value.replace(/[^0-9]/g, '');
                        field.onChange(val ? Number(val) : 0);
                      }}
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="gender_target"
            render={({ field }) => (
              <FormItem className="md:col-span-2">
                <FormLabel className="text-xs font-bold uppercase tracking-wide text-slate-500">Target Gender</FormLabel>
                <div className="flex gap-3">
                  {[
                    { value: 'MALE', label: 'PRIA', icon: UserCircle2 },
                    { value: 'FEMALE', label: 'WANITA', icon: UserCircle2 },
                    { value: 'ALL', label: 'SEMUA', icon: Users2 }
                  ].map((g) => {
                    const Icon = g.icon;
                    const isActive = field.value === g.value;
                    return (
                      <Button
                        key={g.value}
                        type="button"
                        variant={isActive ? 'default' : 'outline'}
                        className={cn(
                          "flex-1 rounded-xl h-11 font-bold text-xs cursor-pointer transition-all",
                          isActive 
                            ? "bg-primary hover:bg-primary text-white dark:text-white" 
                            : "hover:bg-slate-50 dark:hover:bg-white/5"
                        )}
                        onClick={() => field.onChange(g.value)}
                      >
                        <Icon className={cn("w-4 h-4 mr-2", isActive ? "text-white dark:text-white" : "")} />
                        {g.label}
                      </Button>
                    );
                  })}
                </div>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      </div>

       {/* Visit Info (Conditional) */}
       {/* Visit Info (Conditional) */}
       {jobType === 'VISIT' && (
        <div className="p-6 md:p-8 rounded-[32px] bg-blue-50/50 dark:bg-blue-500/10 border-2 border-blue-100 dark:border-blue-500/10 space-y-6 animate-in zoom-in-95">
           <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 dark:bg-blue-500/20 rounded-lg text-blue-600 dark:text-blue-400">
                <MapPin className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-black uppercase tracking-widest text-blue-900 dark:text-blue-200">Informasi Visit</h4>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="location"
                  render={({ field }) => (
                    <FormItem className="md:col-span-2">
                    <FormLabel className="text-xs font-bold text-blue-700/70 dark:text-blue-300/70 italic">Lokasi Lengkap Pelaksanaan</FormLabel>
                    <FormControl>
                        <Input placeholder="cth: Orixa Studio, Jl. Sudirman No. 1, Jakarta Selatan" className="h-14 bg-white dark:bg-black/20 border-blue-200 dark:border-blue-500/20 rounded-xl focus:border-blue-500 transition-all font-medium" {...field} />
                    </FormControl>
                    <FormMessage className="text-xs font-bold text-rose-500" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="visit_time"
                  render={({ field }) => (
                    <FormItem>
                    <FormLabel className="text-xs font-bold text-blue-700/70 dark:text-blue-300/70 italic">Jam Mulai Visit</FormLabel>
                    <FormControl>
                        <div className="relative">
                            <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-400" />
                            <Input 
                              type="time"
                              className="h-12 pl-12 bg-white dark:bg-black/20 border-blue-200 dark:border-blue-500/20 rounded-xl focus:border-blue-500" 
                              {...field} 
                            />
                        </div>
                    </FormControl>
                    <FormMessage className="text-xs font-bold text-rose-500" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="talent_domicile"
                  render={({ field }) => {
                    const doms = field.value || [];
                    return (
                    <FormItem>
                    <FormLabel className="text-xs font-bold text-blue-700/70 dark:text-blue-300/70 italic">Domisili Talent (Ketik & pisahkan dengan koma)</FormLabel>
                    <FormControl>
                        <div className="min-h-12 p-2 bg-white dark:bg-black/20 border-2 border-blue-200 dark:border-blue-500/20 rounded-xl flex flex-wrap gap-2 items-center transition-all focus-within:border-blue-500">
                            {doms.map((dom, i) => (
                              <Badge key={i} className="bg-blue-500 hover:bg-blue-600 text-white border-transparent px-2 py-1 rounded-lg flex items-center gap-1 animate-in zoom-in-50">
                                {dom}
                                <button type="button" onClick={() => field.onChange(doms.filter((_, idx) => idx !== i))} className="hover:text-amber-200">
                                  <Clock className="w-3 h-3 rotate-45" /> {/* Use rotate for 'X' look or just simple X */}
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
                    <FormMessage className="text-xs font-bold text-rose-500" />
                    </FormItem>
                  )}}
                />
           </div>
        </div>
       )}
    </div>
  );
}
