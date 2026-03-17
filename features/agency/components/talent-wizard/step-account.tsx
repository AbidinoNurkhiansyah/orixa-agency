"use client";

import { useState } from "react";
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
import { Eye, EyeOff, Mail, Lock } from "lucide-react";

interface StepAccountProps {
  isEdit?: boolean;
}

export const StepAccount = ({ isEdit = false }: StepAccountProps) => {
  const form = useFormContext();
  const { control, trigger } = form;
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField
          control={control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Username
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="@username"
                  className="rounded-xl h-12 bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 shadow-sm"
                  {...field}
                  value={field.value ?? ""}
                />
              </FormControl>
              <FormMessage className="text-[10px]" />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Email Address
              </FormLabel>
              <FormControl>
                <div className="relative flex items-center">
                  <Mail className="absolute left-4 h-4 w-4 text-slate-400 z-10" />
                  <Input
                    placeholder="email"
                    type="text"
                    value={(field.value ?? "").replace("@gmail.com", "")}
                    onChange={(e) => {
                      const username = e.target.value.replace(
                        /[^a-zA-Z0-9._-]/g,
                        "",
                      );
                      field.onChange(username ? `${username}@gmail.com` : "");
                    }}
                    className="pl-11 pr-28 rounded-xl h-12 bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 shadow-sm"
                  />
                  <span className="absolute right-4 text-xs font-bold text-slate-400 select-none pointer-events-none tracking-tight">
                    @gmail.com
                  </span>
                </div>
              </FormControl>
              <FormMessage className="text-[10px]" />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Password {isEdit && (
                  <span className="text-[10px] lowercase font-normal text-slate-400 ml-1">
                    (Leave empty to keep current)
                  </span>
                )}
              </FormLabel>
              <FormControl>
                <div className="relative flex items-center">
                  <Lock className="absolute left-4 h-4 w-4 text-slate-400 z-10" />
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="********"
                    {...field}
                    onChange={(e) => {
                      field.onChange(e);
                      const confirmVal = form.getValues("confirmPassword");
                      if (confirmVal) {
                        trigger(["password", "confirmPassword"]);
                      } else {
                        trigger("password");
                      }
                    }}
                    value={field.value ?? ""}
                    className="pl-11 pr-12 rounded-xl h-12 bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 shadow-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </FormControl>
              <FormMessage className="text-[10px]" />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Confirm Password {isEdit && (
                  <span className="text-[10px] lowercase font-normal text-slate-400 ml-1">
                    (Optional if no change)
                  </span>
                )}
              </FormLabel>
              <FormControl>
                <div className="relative flex items-center">
                  <Lock className="absolute left-4 h-4 w-4 text-slate-400 z-10" />
                  <Input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="********"
                    {...field}
                    onChange={(e) => {
                      field.onChange(e);
                      trigger(["password", "confirmPassword"]);
                    }}
                    value={field.value ?? ""}
                    className="pl-11 pr-12 rounded-xl h-12 bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 shadow-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </FormControl>
              <FormMessage className="text-[10px]" />
            </FormItem>
          )}
        />

        {isEdit && (
          <FormField
            control={control}
            name="status"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                  Account Status
                </FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger className="rounded-xl h-12 bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 shadow-sm">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="rounded-xl">
                    <SelectItem value="ACTIVE">Active</SelectItem>
                    <SelectItem value="SUSPENDED">Suspended</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage className="text-[10px]" />
              </FormItem>
            )}
          />
        )}
      </div>
    </div>
  );
};
