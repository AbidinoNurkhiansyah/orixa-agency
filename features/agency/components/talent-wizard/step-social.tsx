"use client";

import { useFormContext, useFieldArray } from "react-hook-form";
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
import { Button } from "@/components/ui/button";
import { Plus, Trash2, Share2 } from "lucide-react";

export const StepSocial = () => {
  const { control } = useFormContext();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "social_media",
  });

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-pink-500/10 text-pink-500">
            <Share2 className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Social Media Platforms
          </h3>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="rounded-lg h-10 px-4 text-xs font-bold border-slate-200 dark:border-white/10"
          onClick={() =>
            append({
              platform: "instagram",
              username: "",
              followers_count: 0,
              link: "",
              avg_views: 0,
              engagement_rate: 0,
            })
          }
        >
          <Plus className="w-4 h-4 mr-2" /> Add Platform
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {fields.map((field, index) => (
          <div
            key={field.id}
            className="p-6 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 relative group shadow-sm transition-all hover:shadow-md"
          >
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-rose-50 dark:bg-rose-500/10 text-rose-500 hover:bg-rose-100 border border-rose-100 dark:border-rose-500/20 opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={() => remove(index)}
            >
              <Trash2 className="w-4 h-4" />
            </Button>

            <div className="space-y-4">
              <FormField
                control={control}
                name={`social_media.${index}.platform`}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      Platform
                    </FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger className="rounded-xl h-12 bg-slate-50/50 dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-sm">
                          <SelectValue placeholder="Platform" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="rounded-xl">
                        <SelectItem value="instagram">Instagram</SelectItem>
                        <SelectItem value="tiktok">TikTok</SelectItem>
                        <SelectItem value="youtube">YouTube</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />

              <FormField
                control={control}
                name={`social_media.${index}.username`}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      Username
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Username"
                        className="rounded-xl h-12 bg-slate-50/50 dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-sm"
                        {...field}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />

              <FormField
                control={control}
                name={`social_media.${index}.followers_count`}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      Followers Count
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="0"
                        className="rounded-xl h-12 bg-slate-50/50 dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-sm"
                        {...field}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />

              <FormField
                control={control}
                name={`social_media.${index}.link`}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      Profile Link
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="https://..."
                        className="rounded-xl h-12 bg-slate-50/50 dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-sm"
                        {...field}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={control}
                  name={`social_media.${index}.avg_views`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        Avg. Views
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="0"
                          className="rounded-xl h-12 bg-slate-50/50 dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-sm"
                          {...field}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={control}
                  name={`social_media.${index}.engagement_rate`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        Eng. Rate (%)
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          step="0.01"
                          placeholder="0.00"
                          className="rounded-xl h-12 bg-slate-50/50 dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-sm"
                          {...field}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
              </div>
            </div>
          </div>
        ))}

        {fields.length === 0 && (
          <div className="md:col-span-2 flex flex-col items-center justify-center p-12 border-2 border-dashed border-slate-200 dark:border-white/10 rounded-3xl gap-4">
            <div className="p-4 rounded-full bg-slate-50 dark:bg-white/5">
              <Share2 className="w-8 h-8 text-slate-300 dark:text-slate-600" />
            </div>
            <div className="text-center">
              <p className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest">
                No Platforms Added
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Add at least one social media platform to continue.
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              className="rounded-xl px-6 border-primary text-primary hover:bg-primary/5 font-bold"
              onClick={() =>
                append({
                  platform: "instagram",
                  username: "",
                  followers_count: 0,
                  link: "",
                  avg_views: 0,
                  engagement_rate: 0,
                })
              }
            >
              Add Platform Now
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
