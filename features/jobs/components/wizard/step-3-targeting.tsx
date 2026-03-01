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
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, UserCircle2, Users2, Star } from "lucide-react";
import { JobFormValues } from "@/features/jobs/schemas/job-schema";
import { cn } from "@/lib/utils";

import { useQuery } from "@tanstack/react-query";
import { nicheService } from "@/services/niche-service";
import { Loader2 } from "lucide-react";

const INFLUENCER_CATEGORIES = [
  { id: "Nano Influencer", label: "Nano Influencer", desc: "1.000 – 10.000" },
  {
    id: "Micro Influencer",
    label: "Micro Influencer",
    desc: "10.000 – 100.000",
  },
  {
    id: "Macro Influencer",
    label: "Macro Influencer",
    desc: "100.000 – 1.000.000",
  },
  { id: "Mega Influencer", label: "Mega Influencer", desc: "1.000.000+" },
];

export function StepTargeting() {
  const form = useFormContext<JobFormValues>();

  const { data: niches, isLoading: isLoadingNiches } = useQuery({
    queryKey: ["niches"],
    queryFn: () => nicheService.getAll(),
  });

  const toggleNiche = (nicheValue: string) => {
    const currentNiches =
      form.getValues("niche")?.split(", ").filter(Boolean) || [];
    if (currentNiches.includes(nicheValue)) {
      const updated = currentNiches.filter((n) => n !== nicheValue);
      form.setValue("niche", updated.join(", "));
    } else {
      form.setValue("niche", [...currentNiches, nicheValue].join(", "));
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
      <div className="space-y-2">
        <h3 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-3">
          <Users className="w-6 h-6 text-primary" />
          Kriteria & Targeting
        </h3>
        <p className="text-slate-500 dark:text-slate-400">
          Tentukan siapa influence yang cocok untuk campaign ini.
        </p>
      </div>

      {/* Influencer Criteria */}
      <div className="p-6 md:p-8 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 space-y-4">
        <h4 className="text-sm font-black uppercase tracking-widest text-slate-400">
          Persona Talent
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="niche"
            render={({ field }) => {
              const selectedNiches =
                field.value?.split(", ").filter(Boolean) || [];
              return (
                <FormItem className="md:col-span-2">
                  <FormLabel className="text-xs font-bold tracking-wide text-slate-500">
                    Minat Niche (Bisa Pilih Beberapa)
                  </FormLabel>
                  <div className="flex flex-wrap gap-2">
                    {isLoadingNiches ? (
                      <div className="flex items-center gap-2 text-slate-400 text-xs font-medium animate-pulse">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Memuat kategori niche...
                      </div>
                    ) : niches && niches.length > 0 ? (
                      niches.map((niche) => {
                        const isSelected = selectedNiches.includes(niche.name);
                        return (
                          <div
                            key={niche.niche_id}
                            onClick={() => toggleNiche(niche.name)}
                            className={cn(
                              "group cursor-pointer flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 select-none text-sm font-bold",
                              isSelected
                                ? "bg-primary border-primary text-white shadow-md shadow-primary/20"
                                : "bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-primary/50 hover:text-primary",
                            )}
                          >
                            {niche.name}
                          </div>
                        );
                      })
                    ) : (
                      <div className="text-slate-400 text-xs italic py-2">
                        Tidak ada kategori niche yang tersedia.
                      </div>
                    )}
                  </div>
                  <FormMessage />
                </FormItem>
              );
            }}
          />

          <div className="space-y-4">
            <FormLabel className="text-xs font-bold uppercase tracking-wide text-slate-500">
              Rentang Usia
            </FormLabel>
            <div className="flex gap-3 items-center">
              <FormField
                control={form.control}
                name="age_min"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="Min"
                        className="h-12 bg-white dark:bg-black/20 rounded-xl text-center"
                        {...field}
                        onChange={(e) => field.onChange(Number(e.target.value))}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <span className="font-bold text-slate-300">-</span>
              <FormField
                control={form.control}
                name="age_max"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="Max"
                        className="h-12 bg-white dark:bg-black/20 rounded-xl text-center"
                        {...field}
                        onChange={(e) => field.onChange(Number(e.target.value))}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>
          </div>

          <FormField
            control={form.control}
            name="influencer_categories"
            render={({ field }) => {
              const selectedCategories = field.value || [];

              const toggleCategory = (catName: string) => {
                const isSelected = selectedCategories.some(
                  (c) => c.name === catName,
                );
                if (isSelected) {
                  field.onChange(
                    selectedCategories.filter((c) => c.name !== catName),
                  );
                } else {
                  field.onChange([
                    ...selectedCategories,
                    { name: catName, count: 1, fee: 0 },
                  ]);
                }
              };

              const updateCategory = (catName: string, updates: any) => {
                field.onChange(
                  selectedCategories.map((c) =>
                    c.name === catName ? { ...c, ...updates } : c,
                  ),
                );
              };

              return (
                <FormItem className="md:col-span-2">
                  <FormLabel className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    Kategori Influencer
                  </FormLabel>
                  <FormControl>
                    <div className="space-y-4">
                      {/* Selection Buttons */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3">
                        {INFLUENCER_CATEGORIES.map((cat) => {
                          const isSelected = selectedCategories.some(
                            (c) => c.name === cat.id,
                          );
                          return (
                            <div
                              key={cat.id}
                              onClick={() => toggleCategory(cat.id)}
                              className={cn(
                                "group cursor-pointer flex flex-col items-center justify-center gap-1 p-2 sm:p-4 rounded-xl border-2 transition-all duration-200 select-none text-center",
                                isSelected
                                  ? "bg-primary border-primary text-white shadow-lg shadow-primary/20"
                                  : "bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-primary/50 hover:text-primary",
                              )}
                            >
                              <Star
                                className={cn(
                                  "w-4 h-4 sm:w-5 sm:h-5 mb-1",
                                  isSelected
                                    ? "text-white fill-white"
                                    : "text-slate-400 group-hover:text-primary",
                                )}
                              />
                              <span className="text-[10px] sm:text-xs font-bold leading-tight">
                                {cat.label}
                              </span>
                              <span
                                className={cn(
                                  "text-[8px] sm:text-[9px] font-medium leading-none opacity-80",
                                  isSelected ? "text-white" : "text-slate-400",
                                )}
                              >
                                {cat.desc} Folls
                              </span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Inputs for Selected Categories */}
                      {selectedCategories.length > 0 && (
                        <div className="space-y-3 mt-4">
                          <p className="text-xs font-bold text-slate-500 mb-2">
                            Detail Talent per Kategori
                          </p>
                          {selectedCategories.map((selected) => (
                            <div
                              key={selected.name}
                              className="flex flex-col sm:flex-row gap-3 items-center p-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 animate-in fade-in slide-in-from-top-2"
                            >
                              <span className="font-bold text-sm w-full sm:w-1/3 text-slate-700 dark:text-slate-300">
                                {selected.name}
                              </span>

                              <div className="flex-1 w-full relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                                  Jml:
                                </span>
                                <Input
                                  type="number"
                                  className="h-10 pl-10 bg-white dark:bg-black/20"
                                  placeholder="Berapa orang?"
                                  value={selected.count || ""}
                                  onChange={(e) =>
                                    updateCategory(selected.name, {
                                      count: Number(e.target.value),
                                    })
                                  }
                                />
                              </div>

                              <div className="flex-1 w-full relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                                  Rp
                                </span>
                                <Input
                                  type="text"
                                  className="h-10 pl-8 bg-white dark:bg-black/20 font-mono"
                                  placeholder="Fee per talent"
                                  value={
                                    selected.fee
                                      ? selected.fee.toLocaleString("id-ID")
                                      : ""
                                  }
                                  onChange={(e) => {
                                    const val = e.target.value.replace(
                                      /[^0-9]/g,
                                      "",
                                    );
                                    updateCategory(selected.name, {
                                      fee: val ? Number(val) : 0,
                                    });
                                  }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                      {selectedCategories.length > 0 && (
                        <div className="flex justify-between items-center p-4 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 rounded-xl mt-4">
                          <div>
                            <p className="text-xs font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                              Total Budget Talent
                            </p>
                            <p className="text-[10px] text-emerald-500/80 font-medium">
                              Otomatis terhitung dari (Jml × Fee)
                            </p>
                          </div>
                          <div className="text-xl font-black font-mono text-emerald-700 dark:text-emerald-300">
                            Rp{" "}
                            {selectedCategories
                              .reduce(
                                (acc, curr) =>
                                  acc + (curr.count || 0) * (curr.fee || 0),
                                0,
                              )
                              .toLocaleString("id-ID")}
                          </div>
                        </div>
                      )}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              );
            }}
          />

          <FormField
            control={form.control}
            name="gender_target"
            render={({ field }) => (
              <FormItem className="md:col-span-2">
                <FormLabel className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  Target Gender
                </FormLabel>
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                  {[
                    { value: "MALE", label: "PRIA", icon: UserCircle2 },
                    { value: "FEMALE", label: "WANITA", icon: UserCircle2 },
                    {
                      value: "FEMALE_HIJAB",
                      label: "WANITA HIJAB",
                      icon: UserCircle2,
                    },
                    {
                      value: "FEMALE_NON_HIJAB",
                      label: "WANITA NON-HIJAB",
                      icon: UserCircle2,
                    },
                    { value: "ALL", label: "BEBAS", icon: Users2 },
                  ].map((g) => {
                    const Icon = g.icon;
                    const isActive = field.value === g.value;
                    return (
                      <Button
                        key={g.value}
                        type="button"
                        variant={isActive ? "default" : "outline"}
                        className={cn(
                          "flex-1 rounded-xl h-11 font-bold text-xs cursor-pointer transition-all",
                          isActive
                            ? "bg-primary hover:bg-primary text-white dark:text-white"
                            : "hover:bg-slate-50 dark:hover:bg-white/5",
                        )}
                        onClick={() => field.onChange(g.value)}
                      >
                        <Icon
                          className={cn(
                            "w-4 h-4 mr-2",
                            isActive ? "text-white dark:text-white" : "",
                          )}
                        />
                        {g.label}
                      </Button>
                    );
                  })}
                </div>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      </div>
    </div>
  );
}
