"use client";

import { useCallback, useRef } from "react";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { User, Phone, Briefcase } from "lucide-react";
import { StepProps } from "./types";
import { authService } from "@/services/auth-service";

export function StepContact({ form }: StepProps) {
  const debounceTimers = useRef<Record<string, NodeJS.Timeout>>({});

  const handleChange = useCallback(
    (fieldName: string, fieldOnChange: (...event: any[]) => void) =>
      (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        fieldOnChange(e);
        if (debounceTimers.current[fieldName]) {
          clearTimeout(debounceTimers.current[fieldName]);
        }
        form.clearErrors(fieldName as any);
        debounceTimers.current[fieldName] = setTimeout(() => {
          form.trigger(fieldName as any);
        }, 800);
      },
    [form],
  );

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
                  placeholder="Enter your PIC Name"
                  {...field}
                  onChange={handleChange(field.name, field.onChange)}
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
        name="phone"
        render={({ field }) => (
          <FormItem className="space-y-1">
            <FormLabel className="text-[10px] font-black uppercase tracking-wider ml-1">
              WhatsApp Number
            </FormLabel>
            <div className="relative group">
              <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
              <FormControl>
                <Input
                  type="number"
                  placeholder="08xxxxxxxxxx"
                  {...field}
                  onChange={(e) => {
                    field.onChange(e);
                    const val = e.target.value;
                    if (debounceTimers.current.phone_api) {
                      clearTimeout(debounceTimers.current.phone_api);
                    }
                    form.clearErrors("phone");
                    debounceTimers.current.phone_api = setTimeout(async () => {
                      const isValid = await form.trigger("phone");
                      if (isValid && val.length >= 10) {
                        try {
                          const res = await authService.checkPhoneUnique(val);
                          if (!res.isUnique) {
                            form.setError("phone", {
                              type: "manual",
                              message: "Nomor WhatsApp ini sudah terdaftar",
                            });
                          }
                        } catch (err) {}
                      }
                    }, 800);
                  }}
                  className="pl-10 h-10 rounded-xl text-xs [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none min-w-0"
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
              Position / Role
            </FormLabel>
            <div className="relative group">
              <Briefcase className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
              <FormControl>
                <Input
                  placeholder="Manager, Director, etc."
                  {...field}
                  value={field.value || ""}
                  onChange={handleChange(field.name, field.onChange)}
                  className="pl-10 h-10 rounded-xl text-xs"
                />
              </FormControl>
            </div>
            <FormMessage className="text-[9px]" />
          </FormItem>
        )}
      />
    </>
  );
}
