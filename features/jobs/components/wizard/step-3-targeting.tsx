"use client";

import React from "react";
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
import {
  Users,
  UserCircle2,
  Users2,
  Star,
  Check,
  ChevronsUpDown,
  X,
} from "lucide-react";
import { JobFormValues } from "@/features/jobs/schemas/job-schema";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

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
              const [open, setOpen] = React.useState(false);

              return (
                <FormItem className="md:col-span-2">
                  <FormLabel className="text-xs font-bold tracking-wide text-slate-500">
                    Minat Niche
                  </FormLabel>
                  <div className="space-y-3">
                    <Popover open={open} onOpenChange={setOpen}>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant="outline"
                            role="combobox"
                            aria-expanded={open}
                            className={cn(
                              "w-full justify-between h-12 bg-white dark:bg-white/5 rounded-xl border-slate-200 dark:border-white/10 px-4 text-sm font-bold transition-all duration-200",
                              "hover:bg-slate-50 dark:hover:bg-white/10 hover:border-primary/50 hover:shadow-sm cursor-pointer",
                              open &&
                                "ring-2 ring-primary/20 border-primary bg-slate-50 dark:bg-white/10",
                              !field.value && "text-slate-400 font-medium",
                            )}
                          >
                            {selectedNiches.length > 0
                              ? `${selectedNiches.length} Niche Terpilih`
                              : "Pilih kategori niche..."}
                            <ChevronsUpDown
                              className={cn(
                                "ml-2 h-4 w-4 shrink-0 transition-transform duration-200 opacity-50",
                                open && "rotate-180 opacity-100 text-primary",
                              )}
                            />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-[--radix-popover-trigger-width] p-0 rounded-xl border-slate-200 dark:border-white/10 bg-white/95 dark:bg-[#12121a]/95 backdrop-blur-md shadow-2xl">
                        <Command className="bg-transparent">
                          <CommandInput
                            placeholder="Cari niche..."
                            className="h-10 text-xs font-bold"
                          />
                          <CommandList>
                            <CommandEmpty className="py-4 text-center text-xs text-slate-500">
                              Niche tidak ditemukan.
                            </CommandEmpty>
                            <CommandGroup>
                              {isLoadingNiches ? (
                                <div className="flex items-center justify-center py-6 gap-2 text-slate-400 text-xs font-medium">
                                  <Loader2 className="w-4 h-4 animate-spin text-primary" />
                                  <span>Memuat...</span>
                                </div>
                              ) : (
                                niches?.map((niche) => {
                                  const isSelected = selectedNiches.includes(
                                    niche.name,
                                  );
                                  return (
                                    <CommandItem
                                      key={niche.niche_id}
                                      value={niche.name}
                                      onSelect={() => {
                                        toggleNiche(niche.name);
                                      }}
                                      className="flex items-center justify-between py-2.5 px-3 cursor-pointer rounded-lg text-xs font-bold data-[selected=true]:bg-primary/10 data-[selected=true]:text-primary transition-all duration-200"
                                    >
                                      <div className="flex items-center gap-2">
                                        <div
                                          className={cn(
                                            "flex h-4 w-4 items-center justify-center rounded border border-slate-300 dark:border-white/20 transition-all duration-300",
                                            isSelected
                                              ? "bg-primary border-primary scale-110 shadow-sm shadow-primary/30"
                                              : "bg-transparent",
                                          )}
                                        >
                                          {isSelected && (
                                            <Check className="h-3 w-3 text-white animate-in zoom-in-50 duration-300" />
                                          )}
                                        </div>
                                        <span>{niche.name}</span>
                                      </div>
                                    </CommandItem>
                                  );
                                })
                              )}
                            </CommandGroup>
                          </CommandList>
                        </Command>
                      </PopoverContent>
                    </Popover>

                    {selectedNiches.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 p-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-dashed border-slate-200 dark:border-white/10 transition-all">
                        {selectedNiches.map((nicheName) => (
                          <Badge
                            key={nicheName}
                            variant="secondary"
                            className="pl-2.5 pr-1 py-1 rounded-lg bg-white dark:bg-white/10 border-slate-200 dark:border-white/20 text-slate-700 dark:text-slate-200 text-[10px] font-bold shadow-sm"
                          >
                            {nicheName}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleNiche(nicheName);
                              }}
                              className="ml-1 p-0.5 rounded-md hover:bg-rose-500 hover:text-white transition-colors cursor-pointer"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </Badge>
                        ))}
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
                    { value: "male", label: "Male", icon: UserCircle2 },
                    {
                      value: "female_hijab",
                      label: "Female (Hijab)",
                      icon: UserCircle2,
                    },
                    {
                      value: "female_non_hijab",
                      label: "Female (Non-Hijab)",
                      icon: UserCircle2,
                    },
                    { value: "all", label: "Any / All", icon: Users2 },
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
