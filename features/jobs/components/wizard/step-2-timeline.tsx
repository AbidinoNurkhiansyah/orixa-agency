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
import { Calendar, ArrowRight } from "lucide-react";
import { JobFormValues } from "@/features/jobs/schemas/job-schema";

export function StepTimeline() {
  const form = useFormContext<JobFormValues>();

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-500">
      <div className="space-y-2">
        <h3 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-3">
          <Calendar className="w-6 h-6 text-primary" />
          Timeline Project
        </h3>
        <p className="text-slate-500 dark:text-slate-400">
          Atur jadwal pendaftaran, pelaksanaan campaign, hingga deadline posting konten.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8">
        
        {/* Registration */}
        <div className="p-6 rounded-[32px] bg-indigo-50/50 dark:bg-indigo-500/5 border-2 border-indigo-100 dark:border-indigo-500/10 space-y-4">
            <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold text-xs ring-4 ring-white dark:ring-[#0f1117]">1</div>
                <h4 className="text-sm font-black uppercase tracking-widest text-indigo-900 dark:text-indigo-200">Periode Pendaftaran</h4>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField control={form.control} name="registration_start_date" render={({ field }) => (
                    <FormItem className="space-y-2">
                        <FormLabel className="text-xs font-bold text-slate-500">Mulai</FormLabel>
                        <FormControl><Input type="date" className="bg-white dark:bg-black/20 h-12 rounded-xl border-transparent shadow-sm" {...field} /></FormControl><FormMessage />
                    </FormItem>
                )} />
                <FormField control={form.control} name="registration_end_date" render={({ field }) => (
                    <FormItem className="space-y-2">
                        <FormLabel className="text-xs font-bold text-slate-500">Selesai</FormLabel>
                        <FormControl><Input type="date" className="bg-white dark:bg-black/20 h-12 rounded-xl border-transparent shadow-sm" {...field} /></FormControl><FormMessage />
                    </FormItem>
                )} />
            </div>
        </div>

        {/* Campaign */}
        <div className="p-6 rounded-[32px] bg-orange-50/50 dark:bg-orange-500/5 border-2 border-orange-100 dark:border-orange-500/10 space-y-4">
             <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-500/20 flex items-center justify-center text-orange-600 dark:text-orange-400 font-bold text-xs ring-4 ring-white dark:ring-[#0f1117]">2</div>
                <h4 className="text-sm font-black uppercase tracking-widest text-orange-900 dark:text-orange-200">Periode Pelaksanaan</h4>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField control={form.control} name="campaign_start_date" render={({ field }) => (
                    <FormItem className="space-y-2">
                         <FormLabel className="text-xs font-bold text-slate-500">Mulai</FormLabel>
                        <FormControl><Input type="date" className="bg-white dark:bg-black/20 h-12 rounded-xl border-transparent shadow-sm" {...field} /></FormControl><FormMessage />
                    </FormItem>
                )} />
                <FormField control={form.control} name="campaign_end_date" render={({ field }) => (
                    <FormItem className="space-y-2">
                         <FormLabel className="text-xs font-bold text-slate-500">Selesai</FormLabel>
                        <FormControl><Input type="date" className="bg-white dark:bg-black/20 h-12 rounded-xl border-transparent shadow-sm" {...field} /></FormControl><FormMessage />
                    </FormItem>
                )} />
            </div>
        </div>

        {/* Post */}
        <div className="p-6 rounded-[32px] bg-emerald-50/50 dark:bg-emerald-500/5 border-2 border-emerald-100 dark:border-emerald-500/10 space-y-4">
            <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 font-bold text-xs ring-4 ring-white dark:ring-[#0f1117]">3</div>
                <h4 className="text-sm font-black uppercase tracking-widest text-emerald-900 dark:text-emerald-200">Deadline Posting Link</h4>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField control={form.control} name="post_start_date" render={({ field }) => (
                    <FormItem className="space-y-2">
                         <FormLabel className="text-xs font-bold text-slate-500">Mulai Submit</FormLabel>
                        <FormControl><Input type="date" className="bg-white dark:bg-black/20 h-12 rounded-xl border-transparent shadow-sm" {...field} /></FormControl><FormMessage />
                    </FormItem>
                )} />
                <FormField control={form.control} name="post_end_date" render={({ field }) => (
                    <FormItem className="space-y-2">
                         <FormLabel className="text-xs font-bold text-slate-500">Deadline Terakhir</FormLabel>
                        <FormControl><Input type="date" className="bg-white dark:bg-black/20 h-12 rounded-xl border-transparent shadow-sm" {...field} /></FormControl><FormMessage />
                    </FormItem>
                )} />
            </div>
        </div>

      </div>
    </div>
  );
}
