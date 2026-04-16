"use client";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { User, FileText, Zap, Building2 } from "lucide-react";
import { UseFormReturn } from "react-hook-form";
import { ProfileFormValues } from "@/features/profile/hooks/use-profile-form";

interface PICInfoSectionProps {
  form: UseFormReturn<ProfileFormValues>;
}

export function PICInfoSection({ form }: PICInfoSectionProps) {
  return (
    <Card className="rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-white dark:bg-[#12121a] dark:border-white/10">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-bold flex items-center gap-2 text-slate-900 dark:text-white">
          <User className="h-5 w-5 text-primary" />
          Informasi PIC
        </CardTitle>
        <CardDescription className="text-slate-500">
          Informasi dasar untuk mengidentifikasi akun Anda
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem className="space-y-1.5">
              <FormLabel className="text-[11px] font-bold uppercase tracking-wider text-slate-500 ml-0.5">
                Username
              </FormLabel>
              <FormControl>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
                  <Input
                    {...field}
                    placeholder="johndoe"
                    className="pl-10 rounded-xl h-11 bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 focus:ring-0 focus:border-indigo-600 transition-all placeholder:text-slate-400"
                  />
                </div>
              </FormControl>
              <FormMessage className="text-[10px]" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem className="space-y-1.5">
              <FormLabel className="text-[11px] font-bold uppercase tracking-wider text-slate-500 ml-0.5">
                Email
              </FormLabel>
              <FormControl>
                <div className="relative">
                  <FileText className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    {...field}
                    disabled
                    className="pl-10 rounded-xl h-11 bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 cursor-not-allowed italic opacity-60 text-slate-500"
                  />
                </div>
              </FormControl>
              <FormMessage className="text-[10px]" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="pic_name"
          render={({ field }) => (
            <FormItem className="space-y-1.5">
              <FormLabel className="text-[11px] font-bold uppercase tracking-wider text-slate-500 ml-0.5">
                Nama PIC
              </FormLabel>
              <FormControl>
                <div className="relative">
                  <Zap className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    {...field}
                    placeholder="Nama penanggung jawab"
                    className="pl-10 rounded-xl h-11 bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 focus:ring-0 focus:border-indigo-600 transition-all placeholder:text-slate-400"
                  />
                </div>
              </FormControl>
              <FormMessage className="text-[10px]" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="pic_role"
          render={({ field }) => (
            <FormItem className="space-y-1.5">
              <FormLabel className="text-[11px] font-bold uppercase tracking-wider text-slate-500 ml-0.5">
                Jabatan PIC
              </FormLabel>
              <FormControl>
                <div className="relative">
                  <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    {...field}
                    placeholder="Jabatan di perusahaan"
                    className="pl-10 rounded-xl h-11 bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 focus:ring-0 focus:border-indigo-600 transition-all placeholder:text-slate-400"
                  />
                </div>
              </FormControl>
              <FormMessage className="text-[10px]" />
            </FormItem>
          )}
        />
      </CardContent>
    </Card>
  );
}
