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
import { Building2, Phone, Instagram, Zap } from "lucide-react";
import { UseFormReturn } from "react-hook-form";
import {
  ProfileFormValues,
  formatPhone,
} from "@/features/profile/hooks/use-profile-form";

interface BusinessInfoSectionProps {
  form: UseFormReturn<ProfileFormValues>;
}

export function BusinessInfoSection({ form }: BusinessInfoSectionProps) {
  return (
    <Card className="rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-white dark:bg-[#12121a] dark:border-white/10">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-bold flex items-center gap-2 text-slate-900 dark:text-white">
          <Building2 className="h-5 w-5 text-primary" />
          Informasi Bisnis
        </CardTitle>
        <CardDescription className="text-slate-500">
          Detail perusahaan dan identitas brand Anda
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <FormField
          control={form.control}
          name="company_name"
          render={({ field }) => (
            <FormItem className="space-y-1.5">
              <FormLabel className="text-[11px] font-bold uppercase tracking-wider text-slate-500 ml-0.5">
                Nama Perusahaan
              </FormLabel>
              <FormControl>
                <div className="relative">
                  <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    {...field}
                    placeholder="PT. Orixa Digital Agency"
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
          name="brand_name"
          render={({ field }) => (
            <FormItem className="space-y-1.5">
              <FormLabel className="text-[11px] font-bold uppercase tracking-wider text-slate-500 ml-0.5">
                Nama Brand
              </FormLabel>
              <FormControl>
                <div className="relative">
                  <Zap className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    {...field}
                    placeholder="Vincita"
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
          name="phone"
          render={({ field }) => (
            <FormItem className="space-y-1.5">
              <FormLabel className="text-[11px] font-bold uppercase tracking-wider text-slate-500 ml-0.5">
                Nomor WhatsApp
              </FormLabel>
              <FormControl>
                <div className="relative group">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    {...field}
                    placeholder="0812-3456-7890"
                    className="pl-10 rounded-xl h-11 bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 focus:ring-0 focus:border-indigo-600 transition-all placeholder:text-slate-400"
                    onChange={(e) => {
                      const formatted = formatPhone(e.target.value);
                      field.onChange(formatted);
                    }}
                  />
                </div>
              </FormControl>
              <FormMessage className="text-[10px]" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="instagram_link"
          render={({ field }) => (
            <FormItem className="space-y-1.5">
              <FormLabel className="text-[11px] font-bold uppercase tracking-wider text-slate-500 ml-0.5">
                Link Instagram
              </FormLabel>
              <FormControl>
                <div className="relative">
                  <Instagram className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    {...field}
                    placeholder="https://instagram.com/youragency"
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
