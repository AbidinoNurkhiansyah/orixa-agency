'use client';

import React, { useState } from 'react';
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
import { Users, MapPin, Clock, UserCircle2, Users2, Star } from "lucide-react";
import { JobFormValues } from "@/features/jobs/schemas/job-schema";
import { cn } from "@/lib/utils";

import { useQuery } from '@tanstack/react-query';
import { nicheService } from '@/services/niche-service';
import { Loader2 } from 'lucide-react';

const INFLUENCER_CATEGORIES = [
  { id: 'Nano Influencer', label: 'Nano Influencer', desc: '1.000 – 10.000' },
  { id: 'Micro Influencer', label: 'Micro Influencer', desc: '10.000 – 100.000' },
  { id: 'Macro Influencer', label: 'Macro Influencer', desc: '100.000 – 1.000.000' },
  { id: 'Mega Influencer', label: 'Mega Influencer', desc: '1.000.000+' }
];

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
        <h4 className="text-sm font-black uppercase tracking-widest text-slate-400">Persona Talent</h4>
        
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
                              "group cursor-pointer flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 select-none text-sm font-bold",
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
            name="influencer_categories"
            render={({ field }) => {
              const selectedCategories = field.value || [];

              const toggleCategory = (catName: string) => {
                const isSelected = selectedCategories.some((c) => c.name === catName);
                if (isSelected) {
                  field.onChange(selectedCategories.filter((c) => c.name !== catName));
                } else {
                  field.onChange([...selectedCategories, { name: catName, count: 1, fee: 0 }]);
                }
              };

              const updateCategory = (catName: string, updates: any) => {
                field.onChange(
                  selectedCategories.map((c) => (c.name === catName ? { ...c, ...updates } : c))
                );
              };

              return (
                <FormItem className="md:col-span-2">
                  <FormLabel className="text-xs font-bold uppercase tracking-wide text-slate-500">Kategori Influencer</FormLabel>
                  <FormControl>
                    <div className="space-y-4">
                      {/* Selection Buttons */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3">
                        {INFLUENCER_CATEGORIES.map((cat) => {
                          const isSelected = selectedCategories.some((c) => c.name === cat.id);
                          return (
                            <div
                              key={cat.id}
                              onClick={() => toggleCategory(cat.id)}
                              className={cn(
                                "group cursor-pointer flex flex-col items-center justify-center gap-1 p-2 sm:p-4 rounded-xl border-2 transition-all duration-200 select-none text-center",
                                isSelected 
                                  ? "bg-primary border-primary text-white shadow-lg shadow-primary/20" 
                                  : "bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-primary/50 hover:text-primary"
                              )}
                            >
                              <Star className={cn("w-4 h-4 sm:w-5 sm:h-5 mb-1", isSelected ? "text-white fill-white" : "text-slate-400 group-hover:text-primary")} />
                              <span className="text-[10px] sm:text-xs font-bold leading-tight">{cat.label}</span>
                              <span className={cn("text-[8px] sm:text-[9px] font-medium leading-none opacity-80", isSelected ? "text-white" : "text-slate-400")}>{cat.desc} Folls</span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Inputs for Selected Categories */}
                      {selectedCategories.length > 0 && (
                        <div className="space-y-3 mt-4">
                          <p className="text-xs font-bold text-slate-500 mb-2">Detail Talent per Kategori</p>
                          {selectedCategories.map((selected) => (
                            <div key={selected.name} className="flex flex-col sm:flex-row gap-3 items-center p-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 animate-in fade-in slide-in-from-top-2">
                              <span className="font-bold text-sm w-full sm:w-1/3 text-slate-700 dark:text-slate-300">{selected.name}</span>
                              
                              <div className="flex-1 w-full relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">Jml:</span>
                                <Input 
                                  type="number" 
                                  className="h-10 pl-10 bg-white dark:bg-black/20" 
                                  placeholder="Berapa orang?"
                                  value={selected.count || ''}
                                  onChange={(e) => updateCategory(selected.name, { count: Number(e.target.value) })}
                                />
                              </div>

                              <div className="flex-1 w-full relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">Rp</span>
                                <Input 
                                  type="text" 
                                  className="h-10 pl-8 bg-white dark:bg-black/20 font-mono" 
                                  placeholder="Fee per talent"
                                  value={selected.fee ? selected.fee.toLocaleString('id-ID') : ''}
                                  onChange={(e) => {
                                      const val = e.target.value.replace(/[^0-9]/g, '');
                                      updateCategory(selected.name, { fee: val ? Number(val) : 0 });
                                  }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                      {selectedCategories.length > 0 && (
                        <div className="flex justify-between items-center p-4 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 rounded-xl mt-4">
                          <div>
                             <p className="text-xs font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400">Total Budget Talent</p>
                             <p className="text-[10px] text-emerald-500/80 font-medium">Otomatis terhitung dari (Jml × Fee)</p>
                          </div>
                          <div className="text-xl font-black font-mono text-emerald-700 dark:text-emerald-300">
                             Rp {selectedCategories.reduce((acc, curr) => acc + ((curr.count || 0) * (curr.fee || 0)), 0).toLocaleString('id-ID')}
                          </div>
                        </div>
                      )}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              );
            }}
          />

          <FormField
            control={form.control}
            name="gender_target"
            render={({ field }) => (
              <FormItem className="md:col-span-2">
                <FormLabel className="text-xs font-bold uppercase tracking-wide text-slate-500">Target Gender</FormLabel>
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                  {[
                    { value: 'MALE', label: 'PRIA', icon: UserCircle2 },
                    { value: 'FEMALE_HIJAB', label: 'WANITA HIJAB', icon: UserCircle2 },
                    { value: 'FEMALE_NON_HIJAB', label: 'WANITA NON-HIJAB', icon: UserCircle2 },
                    { value: 'ALL', label: 'BEBAS', icon: Users2 }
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
       {(jobType === 'VISIT' || jobType === 'HYBRID') && (
        <div className="p-6 md:p-8 rounded-2xl bg-blue-50/50 dark:bg-blue-500/10 border-2 border-blue-100 dark:border-blue-500/10 space-y-6 animate-in zoom-in-95">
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
                  render={() => {
                    const locations = form.watch('location') || [];
                    const times = form.watch('visit_time') || [];

                    return (
                        <FormItem className="md:col-span-2">
                            <FormLabel className="text-xs font-bold text-blue-700/70 dark:text-blue-300/70 italic">
                                Jadwal & Lokasi Visit
                            </FormLabel>
                            <p className="text-[10px] text-blue-600/60 dark:text-blue-400/60 italic mb-2 leading-tight">
                                Tambahkan lokasi beserta waktu visit secara bersamaan agar jelas keterkaitannya.
                            </p>
                            <FormControl>
                                <div className="space-y-3 bg-white dark:bg-black/20 p-3 sm:p-4 rounded-xl border-2 border-blue-200 dark:border-blue-500/20">
                                    {/* Mapped Pairs */}
                                    {locations.map((loc, i) => (
                                        <div key={i} className="flex justify-between items-center p-3 sm:p-4 bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 rounded-xl animate-in fade-in zoom-in-95 duration-200">
                                            <div className="space-y-1">
                                                <div className="flex items-center gap-2 text-sm font-bold text-blue-900 dark:text-blue-100 leading-tight">
                                                    <MapPin className="w-4 h-4 text-blue-500 shrink-0" /> <span className="line-clamp-2">{loc}</span>
                                                </div>
                                                <div className="flex items-center gap-2 text-xs font-medium text-blue-600 dark:text-blue-400">
                                                    <Clock className="w-4 h-4 text-blue-500 shrink-0" /> <span>{times[i] || 'Waktu tidak ditentukan'}</span>
                                                </div>
                                            </div>
                                            <button type="button" onClick={() => handleRemoveVisit(i)} className="ml-3 p-2 text-xs font-bold text-rose-500 hover:bg-rose-100 dark:hover:bg-rose-500/20 rounded-lg transition-colors shrink-0">
                                                Hapus
                                            </button>
                                        </div>
                                    ))}

                                    {/* Pair Input Maker */}
                                    <div className="flex flex-col sm:flex-row gap-2 mt-4 pt-4 border-t border-blue-100 dark:border-blue-500/20">
                                        <Input 
                                            placeholder="Ketik detail lokasi (cth: Orixa Studio...)" 
                                            value={tempLoc}
                                            onChange={(e) => setTempLoc(e.target.value)}
                                            className="flex-1 bg-white dark:bg-black/40 h-11 border-blue-200 focus-visible:ring-blue-500"
                                        />
                                        <Input 
                                            type="datetime-local" 
                                            value={tempTime}
                                            onChange={(e) => setTempTime(e.target.value)}
                                            className="sm:w-[200px] bg-white dark:bg-black/40 text-slate-700 dark:text-slate-200 h-11 border-blue-200 focus-visible:ring-blue-500"
                                        />
                                        <Button 
                                            type="button" 
                                            onClick={handleAddVisit}
                                            disabled={!tempLoc || !tempTime}
                                            className="bg-blue-600 hover:bg-blue-700 text-white w-full sm:w-auto h-11"
                                        >
                                            Tambah
                                        </Button>
                                    </div>
                                </div>
                            </FormControl>
                            <FormMessage className="text-xs font-bold text-rose-500" />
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
