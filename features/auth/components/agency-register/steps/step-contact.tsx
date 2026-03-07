"use client";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { User, Phone, FileText } from "lucide-react";
import { StepProps } from "./types";

export function StepContact({ form }: StepProps) {
  return (
    <>
      <FormField
        control={form.control}
        name="picName"
        render={({ field }) => (
          <FormItem className="space-y-1">
            <FormLabel className="text-[10px] font-black uppercase tracking-wider ml-1">
              PIC Full Name
            </FormLabel>
            <div className="relative group">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
              <FormControl>
                <Input
                  placeholder="John Doe"
                  {...field}
                  className="pl-10 h-10 rounded-xl text-xs"
                />
              </FormControl>
            </div>
            <FormMessage className="text-[9px]" />
          </FormItem>
        )}
      />
      <div className="grid grid-cols-2 gap-3">
        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem className="space-y-1">
              <FormLabel className="text-[10px] font-black uppercase tracking-wider ml-1">
                WhatsApp
              </FormLabel>
              <div className="relative group">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                <FormControl>
                  <Input
                    placeholder="08..."
                    {...field}
                    className="pl-10 h-10 rounded-xl text-xs"
                  />
                </FormControl>
              </div>
              <FormMessage className="text-[9px]" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="picRole"
          render={({ field }) => (
            <FormItem className="space-y-1">
              <FormLabel className="text-[10px] font-black uppercase tracking-wider ml-1">
                Position
              </FormLabel>
              <div className="relative group">
                <FileText className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                <FormControl>
                  <Input
                    placeholder="Manager"
                    {...field}
                    className="pl-10 h-10 rounded-xl text-xs"
                  />
                </FormControl>
              </div>
              <FormMessage className="text-[9px]" />
            </FormItem>
          )}
        />
      </div>
    </>
  );
}
