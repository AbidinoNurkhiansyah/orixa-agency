import React from 'react';
import { UseFormReturn } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { JobFormValues } from "@/features/jobs/schemas/job-schema";

interface JobFormFieldsProps {
  form: UseFormReturn<JobFormValues, any, any>;
  isLoading?: boolean;
}

export function JobFormFields({ form, isLoading }: JobFormFieldsProps) {
  return (
    <div className="space-y-2">
      <FormField
        control={form.control}
        name="title"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="text-slate-700 dark:text-slate-300 font-bold text-[10px] tracking-widest">Judul Project</FormLabel>
            <FormControl>
              <Input 
                placeholder="cth: Desain Logo untuk Startup Teknologi" 
                disabled={isLoading}
                className="bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 rounded-xl h-11 focus-visible:ring-primary/20"
                {...field} 
              />
            </FormControl>
            <FormMessage className="text-[10px]" />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="description"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="text-slate-700 dark:text-slate-300 font-bold text-[10px] tracking-widest">Deskripsi Pekerjaan</FormLabel>
            <FormControl>
              <Textarea 
                placeholder="Jelaskan kebutuhan project Anda secara detail..." 
                disabled={isLoading}
                className="bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 rounded-xl min-h-[120px] resize-none focus-visible:ring-primary/20"
                {...field} 
              />
            </FormControl>
            <FormMessage className="text-[10px]" />
          </FormItem>
        )}
      />

      <div className="grid grid-cols-2 gap-4">
        <FormField
          control={form.control}
          name="start_date"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-slate-700 dark:text-slate-300 font-bold text-[10px] tracking-widest">Tanggal Mulai</FormLabel>
              <FormControl>
                <Input 
                  type="date"
                  disabled={isLoading}
                  className="bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 rounded-xl h-11 focus-visible:ring-primary/20"
                  {...field} 
                />
              </FormControl>
              <FormMessage className="text-[10px]" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="end_date"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-slate-700 dark:text-slate-300 font-bold text-[10px] tracking-widest">Deadline Project</FormLabel>
              <FormControl>
                <Input 
                  type="date"
                  disabled={isLoading}
                  className="bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 rounded-xl h-11 focus-visible:ring-primary/20"
                  {...field} 
                />
              </FormControl>
              <FormMessage className="text-[10px]" />
            </FormItem>
          )}
        />
      </div>

      <FormField
        control={form.control}
        name="total_amount"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="text-slate-700 dark:text-slate-300 font-bold text-[10px] tracking-widest">Estimasi Budget (Rp) - <span className="text-primary italic">DP 50%</span></FormLabel>
            <FormControl>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">Rp</span>
                <Input 
                  type="text"
                  placeholder="cth: 100,000" 
                  disabled={isLoading}
                  className="bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 rounded-xl h-11 pl-10 focus-visible:ring-primary/20"
                  {...field}
                  value={field.value ? Number(field.value).toLocaleString('en-US') : ''}
                  onChange={(e) => {
                    const val = e.target.value.replace(/[^0-9]/g, '').slice(0, 13);
                    field.onChange(val ? Number(val) : 0);
                  }}
                />
              </div>
            </FormControl>
            <FormMessage className="text-[10px]" />
          </FormItem>
        )}
      />
    </div>
  );
}
