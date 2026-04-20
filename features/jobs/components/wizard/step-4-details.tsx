"use client";

import { useFormContext, useFieldArray } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
  FormLabel,
  FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, Plus, Trash2, Link as LinkIcon } from "lucide-react";
import { JobFormValues } from "@/features/jobs/schemas/job-schema";
import { cn } from "@/lib/utils";

export function StepDetails() {
  const form = useFormContext<JobFormValues>();
  const {
    fields: linkFields,
    append: appendLink,
    remove: removeLink,
  } = useFieldArray({
    control: form.control,
    name: "related_links",
  });

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
      <div className="space-y-2">
        <h3 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-3">
          <FileText className="w-6 h-6 text-primary" />
          Detail & Briefing
        </h3>
        <p className="text-slate-500 dark:text-slate-400">
          Jelaskan ekspektasi Anda agar talent dapat bekerja dengan maksimal dan
          sesuai target.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-8 space-y-8">
          <FormField
            control={form.control}
            name="campaign_about"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-bold text-slate-900 dark:text-white">
                  Deskripsi Kampanye
                </FormLabel>
                <FormDescription className="text-xs">
                  Jelaskan visi dan tujuan dari campaign Anda
                </FormDescription>
                <FormControl>
                  <Textarea
                    placeholder="Contoh: Kami ingin mempromosikan produk skincare terbaru kami yang fokus pada hidrasi kulit..."
                    className="min-h-[150px] resize-none"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="sow"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-bold text-slate-900 dark:text-white">
                  Scope of Work (SOW)
                </FormLabel>
                <FormDescription className="text-xs">
                  Daftar tugas yang harus diselesaikan oleh talent
                </FormDescription>
                <FormControl>
                  <Textarea
                    placeholder="Contoh: &#10;• 1x Reel Post (Durasi 30-60 detik) &#10;• 2x Story with Link &#10;• Tag @brand_anda di caption"
                    className="min-h-[150px] resize-none"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="benefits"
            render={({ field }) => {
              const benfs = field.value || [];
              return (
                <FormItem>
                  <FormLabel className="text-sm font-bold text-slate-900 dark:text-white">
                    Benefit Campaign
                  </FormLabel>
                  <FormDescription className="text-xs">
                    Keuntungan tambahan untuk talent selain Fee (Ketik lalu
                    tekan Enter atau koma)
                  </FormDescription>
                  <FormControl>
                    <div className="min-h-11 px-3 py-2 border border-input rounded-md flex flex-wrap gap-2 items-center bg-transparent focus-within:ring-1 focus-within:ring-ring text-sm">
                      {benfs.map((b, i) => (
                        <Badge
                          key={i}
                          variant="secondary"
                          className="flex items-center gap-1 rounded-sm"
                        >
                          {b}
                          <button
                            type="button"
                            onClick={(_) =>
                              field.onChange(
                                benfs.filter((_, idx) => idx !== i),
                              )
                            }
                            className="hover:text-destructive ml-1"
                          >
                            ×
                          </button>
                        </Badge>
                      ))}
                      <input
                        type="text"
                        placeholder={
                          benfs.length === 0
                            ? "Contoh: Produk skincare, Undangan VIP..."
                            : ""
                        }
                        className="flex-1 bg-transparent border-none outline-none min-w-[200px]"
                        onKeyDown={(e) => {
                          if (e.key === "," || e.key === "Enter") {
                            e.preventDefault();
                            const val = e.currentTarget.value
                              .trim()
                              .replace(/,$/, "");
                            if (val && !benfs.includes(val)) {
                              field.onChange([...benfs, val]);
                              e.currentTarget.value = "";
                            }
                          } else if (
                            e.key === "Backspace" &&
                            !e.currentTarget.value &&
                            benfs.length > 0
                          ) {
                            field.onChange(benfs.slice(0, -1));
                          }
                        }}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              );
            }}
          />
        </div>

        {/* Sidebar Area */}
        <div className="lg:col-span-4 space-y-8">
          <FormField
            control={form.control}
            name="caption_rules"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-bold text-slate-900 dark:text-white">
                  Aturan & Guidelines
                </FormLabel>
                <FormDescription className="text-xs">
                  Caption rules, Do's & Don'ts, Hashtags wajib
                </FormDescription>
                <FormControl>
                  <Textarea
                    placeholder="Aturan penulisan caption..."
                    className="min-h-[150px] resize-none"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <FormLabel className="text-sm font-bold text-slate-900 dark:text-white">
                  Referensi Link
                </FormLabel>
                <p className="text-xs text-muted-foreground mt-1">
                  Tambahkan link moodboard, referensi video, dll.
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => appendLink({ url: "" })}
                className="h-8 text-xs shrink-0 cursor-pointer bg-primary text-white"
              >
                <Plus className="w-3 h-3 mr-1" /> Tambah
              </Button>
            </div>

            <div className="space-y-3">
              {(linkFields || []).length === 0 ? (
                <div className="text-center py-4 px-4 border border-dashed rounded-md text-sm text-muted-foreground">
                  Belum ada link referensi
                </div>
              ) : (
                <div className="space-y-2 max-h-[250px] overflow-y-auto pr-2 custom-scrollbar">
                  {(linkFields || []).map((field, index) => (
                    <div key={field.id} className="flex gap-2 items-center">
                      <div className="flex-1 relative">
                        <Input
                          {...form.register(
                            `related_links.${index}.url` as const,
                          )}
                          placeholder="https://..."
                          className="pl-8"
                        />
                        <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => removeLink(index)}
                        className="text-destructive hover:text-destructive hover:bg-destructive/10 shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
