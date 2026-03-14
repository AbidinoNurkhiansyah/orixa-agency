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

interface StepAccountProps {
  isEdit?: boolean;
}

export const StepAccount = ({ isEdit = false }: StepAccountProps) => {
  const { control } = useFormContext();

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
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
                <Input
                  placeholder="email@example.com"
                  {...field}
                  className="rounded-xl h-12 bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 shadow-sm"
                />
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
                Password {isEdit && "(Leave empty if no change)"}
              </FormLabel>
              <FormControl>
                <Input
                  type="password"
                  placeholder="********"
                  {...field}
                  className="rounded-xl h-12 bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 shadow-sm"
                />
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
