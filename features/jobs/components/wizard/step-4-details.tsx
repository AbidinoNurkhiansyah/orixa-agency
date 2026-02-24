'use client';

import { useFormContext, useFieldArray } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, Plus, Trash2, Link as LinkIcon, Info, ClipboardList, PenTool, Gift } from "lucide-react";
import { JobFormValues } from "@/features/jobs/schemas/job-schema";
import { cn } from "@/lib/utils";

export function StepDetails() {
  const form = useFormContext<JobFormValues>();
  const { fields: linkFields, append: appendLink, remove: removeLink } = useFieldArray({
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
          Jelaskan ekspektasi Anda agar talent dapat bekerja dengan maksimal dan sesuai target.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Content Area */}
        <div className="lg:col-span-8 space-y-6">
          {/* Campaign Overview Section */}
          <div className="p-6 md:p-8 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 space-y-6">
            <div className="flex items-center gap-3 pb-2 border-b border-slate-200 dark:border-slate-800">
              <div className="p-2 bg-primary/10 rounded-xl text-primary">
                <Info className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-black uppercase tracking-widest text-slate-900 dark:text-white">Deskripsi Kampanye</h4>
                <p className="text-[10px] font-bold text-slate-400">Jelaskan visi dan tujuan dari campaign Anda</p>
              </div>
            </div>

            <FormField
              control={form.control}
              name="campaign_about"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <div className="relative group">
                      <Textarea 
                        placeholder="Contoh: Kami ingin mempromosikan produk skincare terbaru kami yang fokus pada hidrasi kulit..." 
                        className="min-h-[180px] resize-none bg-white dark:bg-black/20 border-2 border-slate-100 dark:border-white/5 rounded-2xl p-5 text-base focus:border-primary/50 transition-all shadow-sm focus:shadow-md" 
                        {...field} 
                      />
                      <div className="absolute right-4 bottom-4 flex items-center gap-2">
                         <span className={cn(
                           "text-[10px] font-black px-2 py-1 rounded-md border",
                           (field.value?.length || 0) < 20 
                             ? "bg-rose-50 text-rose-500 border-rose-100 animate-pulse" 
                             : "bg-emerald-50 text-emerald-600 border-emerald-100"
                         )}>
                           {field.value?.length || 0}/20
                         </span>
                         <div className="opacity-10 group-focus-within:opacity-30 transition-opacity">
                            <PenTool className="w-10 h-10" />
                         </div>
                      </div>
                    </div>
                  </FormControl>
                  <FormMessage className="text-xs font-bold text-rose-500" />
                </FormItem>
              )}
            />
          </div>

          {/* SOW Section */}
          <div className="p-6 md:p-8 rounded-2xl bg-white dark:bg-black/20 border-2 border-slate-100 dark:border-white/5 space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-500/10 rounded-xl text-blue-600 dark:text-blue-400">
                <ClipboardList className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-black uppercase tracking-widest text-slate-900 dark:text-white">Scope of Work (SOW)</h4>
                <p className="text-[10px] font-bold text-slate-400">Daftar tugas yang harus diselesaikan oleh talent</p>
              </div>
            </div>

            <FormField
              control={form.control}
              name="sow"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <div className="relative">
                      <Textarea 
                        placeholder="Contoh: &#10;• 1x Reel Post (Durasi 30-60 detik) &#10;• 2x Story with Link &#10;• Tag @brand_anda di caption" 
                        className="min-h-[200px] resize-none bg-slate-50 dark:bg-white/5 border-2 border-slate-100 dark:border-white/5 rounded-2xl p-6 text-sm leading-relaxed focus:border-blue-400/50 transition-all font-medium" 
                        {...field} 
                      />
                      <div className="absolute right-4 bottom-4">
                         <span className={cn(
                           "text-[10px] font-black px-2 py-1 rounded-md border",
                           (field.value?.length || 0) < 10 
                             ? "bg-rose-50 text-rose-500 border-rose-100" 
                             : "bg-emerald-50 text-emerald-600 border-emerald-100"
                         )}>
                           {field.value?.length || 0}/10
                         </span>
                      </div>
                    </div>
                  </FormControl>
                  <FormMessage className="text-xs font-bold text-rose-500" />
                </FormItem>
              )}
            />
          </div>

          {/* Benefits Section */}
          <div className="p-6 md:p-8 rounded-2xl bg-emerald-50/50 dark:bg-emerald-500/5 border border-emerald-100 dark:border-emerald-500/10 space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-500/10 rounded-xl text-emerald-600 dark:text-emerald-400">
                <Gift className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-black uppercase tracking-widest text-slate-900 dark:text-white">Benefit Campaign</h4>
                <p className="text-[10px] font-bold text-slate-400">Keuntungan tambahan untuk talent selain Fee (Ketik & pisahkan dengan koma atau Enter)</p>
              </div>
            </div>

            <FormField
              control={form.control}
              name="benefits"
              render={({ field }) => {
                const benfs = field.value || [];
                return (
                  <FormItem>
                    <FormControl>
                      <div className="min-h-14 p-2 bg-white dark:bg-black/20 border-2 border-emerald-200 dark:border-emerald-500/20 rounded-xl flex flex-wrap gap-2 items-center transition-all focus-within:border-emerald-500">
                        {benfs.map((b, i) => (
                          <Badge key={i} className="bg-emerald-500 hover:bg-emerald-600 text-white border-transparent px-3 py-1.5 rounded-lg flex items-center gap-1 animate-in zoom-in-50 text-xs font-bold shadow-sm">
                            {b}
                            <button type="button" onClick={() => field.onChange(benfs.filter((_, idx) => idx !== i))} className="hover:text-amber-200 ml-1.5 shrink-0 transition-colors">
                              ×
                            </button>
                          </Badge>
                        ))}
                        <input 
                          type="text" 
                          placeholder={benfs.length === 0 ? "cth: Produk Skincare Senilai 500k, Invitation Acara VIP..." : ""}
                          className="flex-1 min-w-[200px] h-10 bg-transparent border-none outline-none text-sm font-medium px-3 text-slate-700 dark:text-slate-200"
                          onKeyDown={(e) => {
                            if (e.key === ',' || e.key === 'Enter') {
                              e.preventDefault();
                              const val = e.currentTarget.value.trim().replace(/,$/, '');
                              if (val && !benfs.includes(val)) {
                                field.onChange([...benfs, val]);
                                e.currentTarget.value = '';
                              }
                            } else if (e.key === 'Backspace' && !e.currentTarget.value && benfs.length > 0) {
                              field.onChange(benfs.slice(0, -1));
                            }
                          }}
                        />
                      </div>
                    </FormControl>
                    <FormMessage className="text-xs font-bold text-rose-500" />
                  </FormItem>
                );
              }}
            />
          </div>
        </div>

        {/* Sidebar Area */}
        <div className="lg:col-span-4 space-y-6">
          {/* Rules Section */}
          <div className="p-6 rounded-2xl bg-amber-50/50 dark:bg-amber-500/5 border border-amber-100 dark:border-amber-500/10 space-y-4">
             <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
                <PenTool className="w-4 h-4" />
                <h4 className="text-[11px] font-black uppercase tracking-widest">Aturan & Guidelines</h4>
             </div>
             
             <FormField
                control={form.control}
                name="caption_rules"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Textarea 
                        placeholder="Do's & Don'ts, Hashtags wajib..." 
                        className="min-h-[180px] text-xs resize-none bg-white dark:bg-black/40 border-amber-200 dark:border-amber-500/20 rounded-xl p-4 focus:ring-amber-500/20 transition-all" 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
          </div>

          {/* Links Section */}
          <div className="p-6 rounded-2xl bg-indigo-50/50 dark:bg-indigo-500/5 border border-indigo-100 dark:border-indigo-500/10 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
                <LinkIcon className="w-4 h-4" />
                <h4 className="text-[11px] font-black uppercase tracking-widest">Referensi Link</h4>
              </div>
              <Button 
                type="button" 
                variant="outline" 
                size="sm" 
                onClick={() => appendLink({ url: "" })} 
                className="h-7 text-[9px] font-bold border-indigo-200 dark:border-indigo-500/30 hover:bg-indigo-100 dark:hover:bg-indigo-500/20 rounded-lg group"
              >
                <Plus className="w-3 h-3 mr-1 transition-transform group-hover:rotate-90" /> TAMBAH
              </Button>
            </div>

            <div className="space-y-3">
              {(linkFields || []).length === 0 ? (
                <div className="text-center py-6 px-4 border-2 border-dashed border-indigo-200 dark:border-indigo-500/20 rounded-xl">
                   <p className="text-[10px] text-indigo-400/70 font-bold italic">Belum ada link referensi</p>
                </div>
              ) : (
                <div className="max-h-[250px] overflow-y-auto pr-2 custom-scrollbar space-y-2">
                  {(linkFields || []).map((field, index) => (
                    <div key={field.id} className="flex gap-2 items-center group animate-in slide-in-from-right-2 fade-in">
                      <div className="flex-1 relative">
                        <Input 
                          {...form.register(`related_links.${index}.url` as const)} 
                          placeholder="https://..." 
                          className="h-10 bg-white dark:bg-black/40 border-indigo-100 dark:border-indigo-500/20 rounded-xl text-[10px] pl-8 focus:ring-indigo-500/20"
                        />
                        <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 text-indigo-300" />
                      </div>
                      <Button 
                        type="button" 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => removeLink(index)} 
                        className="h-9 w-9 p-0 text-rose-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-xl shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <p className="text-[9px] text-slate-400 font-medium leading-relaxed italic">
              * Tambahkan link moodboard, referensi video, atau dokumen pendukung lainnya.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
