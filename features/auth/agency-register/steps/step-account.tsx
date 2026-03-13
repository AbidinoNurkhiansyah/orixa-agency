"use client";

import { useState, useCallback, useRef } from "react";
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
import { authService } from "@/services/auth-service";

export function StepAccount({ form }: StepProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const debounceTimers = useRef<Record<string, NodeJS.Timeout>>({});

  const handleChange = useCallback(
    (fieldName: string, fieldOnChange: (...event: any[]) => void) =>
      (e: React.ChangeEvent<HTMLInputElement>) => {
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
        name="email"
        render={({ field }) => (
          <FormItem className="space-y-1">
            <FormLabel className="text-[10px] font-black text-slate-700 dark:text-slate-300 tracking-wider ml-1 uppercase">
              Email
            </FormLabel>
            <div className="relative group">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
              <FormControl>
                <div className="relative flex items-center">
                  <Input
                    placeholder="Enter agency email"
                    type="text"
                    value={field.value.replace("@gmail.com", "")}
                    onChange={(e) => {
                      const username = e.target.value.replace(
                        /[^a-zA-Z0-9._-]/g,
                        "",
                      );
                      const fullEmail = username ? `${username}@gmail.com` : "";
                      field.onChange(fullEmail);

                      if (debounceTimers.current.email_api) {
                        clearTimeout(debounceTimers.current.email_api);
                      }

                      form.clearErrors("email");

                      if (username.length >= 3) {
                        debounceTimers.current.email_api = setTimeout(
                          async () => {
                            try {
                              const res =
                                await authService.checkEmailUnique(fullEmail);
                              if (!res.isUnique) {
                                form.setError("email", {
                                  type: "manual",
                                  message: "Email ini sudah terdaftar",
                                });
                              }
                            } catch (err) {}
                          },
                          800,
                        );
                      }
                    }}
                    className="pl-10 pr-24 h-10 rounded-xl text-xs w-full"
                  />
                  <span className="absolute right-3 text-[10px] font-black text-slate-400 select-none pointer-events-none tracking-tight">
                    @gmail.com
                  </span>
                </div>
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
                    onChange={(e) => {
                      field.onChange(e);
                      setTimeout(async () => {
                        await form.trigger("password");
                        if (form.getValues("confirmPassword")) {
                          const isConfirmValid =
                            await form.trigger("confirmPassword");
                          if (
                            isConfirmValid &&
                            e.target.value !== form.getValues("confirmPassword")
                          ) {
                            form.setError("confirmPassword", {
                              type: "manual",
                              message: "Password tidak cocok",
                            });
                          }
                        }
                      }, 0);
                    }}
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
                    onChange={(e) => {
                      field.onChange(e);
                      setTimeout(async () => {
                        const isValid = await form.trigger("confirmPassword");
                        if (
                          isValid &&
                          e.target.value !== form.getValues("password")
                        ) {
                          form.setError("confirmPassword", {
                            type: "manual",
                            message: "Password tidak cocok",
                          });
                        }
                      }, 0);
                    }}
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
