"use client";

import { useState } from "react";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { User, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { StepProps } from "./types";

export function StepAccount({ form }: StepProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <>
      <FormField
        control={form.control}
        name="username"
        render={({ field }) => (
          <FormItem className="space-y-1">
            <FormLabel className="text-[10px] font-black text-slate-700 dark:text-slate-300 tracking-wider ml-1 uppercase">
              Username
            </FormLabel>
            <div className="relative group">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
              <FormControl>
                <Input
                  placeholder="unique_username"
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
        name="email"
        render={({ field }) => (
          <FormItem className="space-y-1">
            <FormLabel className="text-[10px] font-black text-slate-700 dark:text-slate-300 tracking-wider ml-1 uppercase">
              Email
            </FormLabel>
            <div className="relative group">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
              <FormControl>
                <Input
                  placeholder="agency@example.com"
                  type="email"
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
          name="password"
          render={({ field }) => (
            <FormItem className="space-y-1">
              <FormLabel className="text-[10px] font-black text-slate-700 dark:text-slate-300 tracking-wider ml-1 uppercase">
                Password
              </FormLabel>
              <div className="relative group">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                <FormControl>
                  <Input
                    type={showPassword ? "text" : "password"}
                    {...field}
                    className="px-10 h-10 rounded-xl text-xs"
                  />
                </FormControl>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 px-1"
                >
                  {showPassword ? (
                    <EyeOff className="h-3.5 w-3.5" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
              <FormMessage className="text-[9px]" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem className="space-y-1">
              <FormLabel className="text-[10px] font-black text-slate-700 dark:text-slate-300 tracking-wider ml-1 uppercase">
                Confirm
              </FormLabel>
              <div className="relative group">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                <FormControl>
                  <Input
                    type={showConfirmPassword ? "text" : "password"}
                    {...field}
                    className="px-10 h-10 rounded-xl text-xs"
                  />
                </FormControl>
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 px-1"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-3.5 w-3.5" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
              <FormMessage className="text-[9px]" />
            </FormItem>
          )}
        />
      </div>
    </>
  );
}
