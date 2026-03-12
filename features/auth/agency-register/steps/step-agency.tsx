"use client";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Building2, Zap, MapPin, Instagram } from "lucide-react";
import { StepProps } from "./types";

export function StepAgency({ form }: StepProps) {
  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        <FormField
          control={form.control}
          name="companyName"
          render={({ field }) => (
            <FormItem className="space-y-1">
              <FormLabel className="text-[10px] font-black uppercase tracking-wider ml-1">
                Legal Name
              </FormLabel>
              <div className="relative group">
                <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                <FormControl>
                  <Input
                    placeholder="PT. Orixa"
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
          name="brandName"
          render={({ field }) => (
            <FormItem className="space-y-1">
              <FormLabel className="text-[10px] font-black uppercase tracking-wider ml-1 flex items-center gap-1">
                Agency Name
              </FormLabel>
              <div className="relative group">
                <Zap className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                <FormControl>
                  <Input
                    placeholder="Orixa Agency"
                    {...field}
                    value={field.value || ""}
                    className="pl-10 h-10 rounded-xl text-xs"
                  />
                </FormControl>
              </div>
              <FormMessage className="text-[9px]" />
            </FormItem>
          )}
        />
      </div>
      <FormField
        control={form.control}
        name="instagramLink"
        render={({ field }) => (
          <FormItem className="space-y-1">
            <FormLabel className="text-[10px] font-black uppercase tracking-wider ml-1">
              Instagram Link
            </FormLabel>
            <div className="relative group">
              <Instagram className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
              <FormControl>
                <Input
                  placeholder="https://instagram.com/youragency"
                  {...field}
                  value={field.value || ""}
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
        name="address"
        render={({ field }) => (
          <FormItem className="space-y-1">
            <FormLabel className="text-[10px] font-black uppercase tracking-wider ml-1">
              Address
            </FormLabel>
            <div className="relative group">
              <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
              <FormControl>
                <Input
                  placeholder="Address here..."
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
        name="description"
        render={({ field }) => (
          <FormItem className="space-y-1">
            <FormLabel className="text-[10px] font-black uppercase tracking-wider ml-1">
              Description
            </FormLabel>
            <FormControl>
              <Textarea
                placeholder="Describe..."
                className="min-h-[80px] rounded-xl p-3 text-xs"
                {...field}
                value={field.value || ""}
              />
            </FormControl>
            <FormMessage className="text-[9px]" />
          </FormItem>
        )}
      />
    </>
  );
}
