"use client";

import { useFormContext } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { nicheService } from "@/services/niche-service";
import { useQuery } from "@tanstack/react-query";

export const StepPersonal = () => {
  const { control } = useFormContext();

  const { data: niches } = useQuery({
    queryKey: ["niches"],
    queryFn: () => nicheService.getAll(),
  });

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField
          control={control}
          name="full_name"
          render={({ field }) => (
            <FormItem className="md:col-span-2">
              <FormLabel className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Full Name
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="John Doe"
                  className="rounded-xl h-12 bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 shadow-sm"
                  {...field}
                />
              </FormControl>
              <FormMessage className="text-[10px]" />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="niche"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Niche / Category
              </FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="rounded-xl h-12 bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 shadow-sm">
                    <SelectValue placeholder="Select Niche" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className="rounded-xl">
                  {niches?.map((n) => (
                    <SelectItem key={n.niche_id} value={n.name}>
                      {n.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage className="text-[10px]" />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="age"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Age
              </FormLabel>
              <FormControl>
                <Input
                  type="number"
                  placeholder="25"
                  className="rounded-xl h-12 bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 shadow-sm"
                  {...field}
                />
              </FormControl>
              <FormMessage className="text-[10px]" />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="job"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Job / Occupation
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="Content Creator / Student"
                  className="rounded-xl h-12 bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 shadow-sm"
                  {...field}
                />
              </FormControl>
              <FormMessage className="text-[10px]" />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="marital_status"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Marital Status
              </FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="rounded-xl h-12 bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 shadow-sm">
                    <SelectValue placeholder="Select Status" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className="rounded-xl">
                  <SelectItem value="single">Single</SelectItem>
                  <SelectItem value="married">Married</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage className="text-[10px]" />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="gender"
          render={({ field }) => (
            <FormItem className="md:col-span-2">
              <FormLabel className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Gender
              </FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="rounded-xl h-12 bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 shadow-sm">
                    <SelectValue placeholder="Select Gender" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className="rounded-xl">
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female_non_hijab">
                    Female (Non-Hijab)
                  </SelectItem>
                  <SelectItem value="female_hijab">Female (Hijab)</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage className="text-[10px]" />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="domicile"
          render={({ field }) => (
            <FormItem className="md:col-span-2">
              <FormLabel className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Domicile Address
              </FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Complete address..."
                  className="rounded-xl bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 shadow-sm min-h-[100px] resize-none"
                  {...field}
                />
              </FormControl>
              <FormMessage className="text-[10px]" />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="payout_bank"
          render={({ field }) => (
            <FormItem className="md:col-span-2">
              <FormLabel className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Bank Payout Info (Optional)
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="BCA - 12345678 - A/N John Doe"
                  className="rounded-xl h-12 bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 shadow-sm"
                  {...field}
                />
              </FormControl>
              <FormMessage className="text-[10px]" />
            </FormItem>
          )}
        />
      </div>
    </div>
  );
};
