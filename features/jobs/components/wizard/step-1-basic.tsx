"use client";

import React, { useState, useEffect } from "react";
import { useFormContext } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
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
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Megaphone,
  MapPin,
  Globe,
  Instagram,
  Video,
  Youtube,
  ShoppingBag,
  Clock,
  X,
  ChevronsUpDown,
  Check,
  Building2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { JobFormValues } from "@/features/jobs/schemas/job-schema";
import { locationService } from "@/services/location-service";
import { useQuery } from "@tanstack/react-query";

interface LocationComboboxProps {
  value: string;
  onChange: (value: string) => void;
  options: { code: string; name: string }[];
  placeholder: string;
  searchPlaceholder?: string;
  disabled?: boolean;
  isLoading?: boolean;
}

function LocationCombobox({
  value,
  onChange,
  options = [],
  placeholder,
  searchPlaceholder = "Cari...",
  disabled = false,
  isLoading = false,
}: LocationComboboxProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          disabled={disabled}
          className={cn(
            "w-full justify-between rounded-xl h-11 bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 shadow-sm font-normal hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer",
            !value && "text-muted-foreground",
          )}
        >
          <span className="truncate">
            {isLoading ? "Loading..." : value || placeholder}
          </span>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-[--radix-popover-trigger-width] p-0 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-lg"
        align="start"
      >
        <Command className="bg-transparent">
          <CommandInput placeholder={searchPlaceholder} className="h-10" />
          <CommandList className="max-h-[250px]">
            <CommandEmpty>Tidak ditemukan.</CommandEmpty>
            <CommandGroup>
              {options.map((item) => (
                <CommandItem
                  key={item.code}
                  value={item.name}
                  onSelect={(currentValue) => {
                    onChange(currentValue === value ? "" : currentValue);
                    setOpen(false);
                  }}
                  className="cursor-pointer rounded-lg px-3 py-2.5 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 data-[selected=true]:bg-slate-100 dark:data-[selected=true]:bg-slate-800"
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      value === item.name ? "opacity-100" : "opacity-0",
                    )}
                  />
                  {item.name}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

const SOCIAL_GROUPS = [
  {
    platform: "Instagram",
    icon: Instagram,
    color: "bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500",
    types: [
      { id: "instagram_reels", label: "Reels" },
      { id: "instagram_story", label: "Story" },
      { id: "instagram_post", label: "Post" },
    ],
  },
  {
    platform: "TikTok",
    icon: Video,
    color: "bg-slate-900",
    types: [
      { id: "tiktok_video", label: "Video" },
      { id: "tiktok_story", label: "Story" },
    ],
  },
  {
    platform: "YouTube",
    icon: Youtube,
    color: "bg-[#FF0000]",
    types: [
      { id: "youtube_short", label: "Short" },
      { id: "youtube_video", label: "Video" },
    ],
  },
  {
    platform: "X / Twitter",
    icon: Globe,
    color: "bg-black",
    types: [{ id: "x_post", label: "Post" }],
  },
  {
    platform: "Facebook",
    icon: Globe,
    color: "bg-[#1877F2]",
    types: [
      { id: "facebook_post", label: "Post" },
      { id: "facebook_story", label: "Story" },
    ],
  },
  {
    platform: "Shopee",
    icon: ShoppingBag,
    color: "bg-[#EE4D2D]",
    types: [{ id: "shopee_video", label: "Shopee Video" }],
  },
];

export function StepBasicInfo() {
  const form = useFormContext<JobFormValues>();
  const jobType = form.watch("job_type");

  // Location dropdown states
  const [locProvince, setLocProvince] = useState("");
  const [locRegency, setLocRegency] = useState("");
  const [locDistrict, setLocDistrict] = useState("");
  const [locVillage, setLocVillage] = useState("");
  const [locDetail, setLocDetail] = useState("");
  const [tempTime, setTempTime] = useState("");

  // Location API queries
  const { data: provinces } = useQuery({
    queryKey: ["job-provinces"],
    queryFn: () => locationService.getProvinces(),
  });

  const provinceCode = provinces?.data?.find(
    (p) => p.name === locProvince,
  )?.code;

  const { data: regencies, isLoading: isLoadingRegencies } = useQuery({
    queryKey: ["job-regencies", provinceCode],
    queryFn: () => locationService.getRegencies(provinceCode!),
    enabled: !!provinceCode,
  });

  const regencyCode = regencies?.data?.find((r) => r.name === locRegency)?.code;

  const { data: districts, isLoading: isLoadingDistricts } = useQuery({
    queryKey: ["job-districts", regencyCode],
    queryFn: () => locationService.getDistricts(regencyCode!),
    enabled: !!regencyCode,
  });

  const districtCode = districts?.data?.find(
    (d) => d.name === locDistrict,
  )?.code;

  const { data: villages, isLoading: isLoadingVillages } = useQuery({
    queryKey: ["job-villages", districtCode],
    queryFn: () => locationService.getVillages(districtCode!),
    enabled: !!districtCode,
  });

  // Reset cascading children when parent changes
  useEffect(() => {
    setLocRegency("");
    setLocDistrict("");
    setLocVillage("");
  }, [locProvince]);

  useEffect(() => {
    setLocDistrict("");
    setLocVillage("");
  }, [locRegency]);

  useEffect(() => {
    setLocVillage("");
  }, [locDistrict]);

  // Build full location string from dropdown selections
  const buildLocationString = () => {
    const parts = [
      locDetail,
      locVillage,
      locDistrict,
      locRegency,
      locProvince,
    ].filter(Boolean);
    return parts.join(", ");
  };

  const canAddVisit = locProvince && locRegency && tempTime;

  const handleAddVisit = () => {
    if (!canAddVisit) return;
    const fullLocation = buildLocationString();
    const currentLocs = form.getValues("location") || [];
    const currentTimes = form.getValues("visit_time") || [];

    form.setValue("location", [...currentLocs, fullLocation]);
    form.setValue("visit_time", [...currentTimes, tempTime.replace("T", " ")]);

    // Reset location form
    setLocProvince("");
    setLocRegency("");
    setLocDistrict("");
    setLocVillage("");
    setLocDetail("");
    setTempTime("");
  };

  const handleRemoveVisit = (index: number) => {
    const currentLocs = form.getValues("location") || [];
    const currentTimes = form.getValues("visit_time") || [];

    form.setValue(
      "location",
      currentLocs.filter((_, i) => i !== index),
    );
    form.setValue(
      "visit_time",
      currentTimes.filter((_, i) => i !== index),
    );
  };

  const togglePlatform = (platformId: string) => {
    const current = form.getValues("social_media") || [];
    if (current.includes(platformId)) {
      form.setValue(
        "social_media",
        current.filter((id) => id !== platformId),
      );
    } else {
      form.setValue("social_media", [...current, platformId]);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-500">
      <div className="space-y-2">
        <h3 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-3">
          <Globe className="w-6 h-6 text-primary" />
          Informasi Dasar
        </h3>
        <p className="text-slate-500 dark:text-slate-400">
          Tentukan tipe campaign, platform, dan anggaran dasar project Anda.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-2">
        {/* Title */}
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem className="space-y-2">
              <FormLabel className="text-xs font-bold tracking-widest uppercase opacity-70">
                Judul Project
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="cth: Campaign Launch Orixa Skin Care - Batch 1"
                  className="h-14 bg-white dark:bg-white/5 border-2 border-slate-200 dark:border-white/10 rounded-2xl px-6 focus:border-primary font-medium text-base transition-all"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      {/* Job Type */}
      <FormField
        control={form.control}
        name="job_type"
        render={({ field }) => (
          <FormItem className="space-y-2">
            <FormLabel className="text-xs font-bold tracking-widest uppercase opacity-70">
              Pilih Tipe Campaign
            </FormLabel>
            <div className="grid grid-cols-2 gap-2 sm:gap-4">
              <Button
                type="button"
                variant={field.value === "NON_VISIT" ? "default" : "outline"}
                onClick={() => form.setValue("job_type", "NON_VISIT")}
                className={cn(
                  "h-24 rounded-2xl font-bold transition-all relative overflow-hidden group border-2 cursor-pointer",
                  field.value === "NON_VISIT"
                    ? "border-primary shadow-lg shadow-primary/25 scale-[1.02] bg-primary hover:bg-primary"
                    : "border-slate-200 dark:border-white/10 hover:border-primary/50 hover:bg-slate-50 dark:hover:bg-white/5",
                )}
              >
                <div className="flex flex-col items-center gap-2 relative z-10">
                  <Megaphone
                    className={cn(
                      "w-6 h-6 transition-colors",
                      field.value === "NON_VISIT"
                        ? "text-white dark:text-white"
                        : "text-slate-400 group-hover:text-primary",
                    )}
                  />
                  <span
                    className={cn(
                      "text-[10px] sm:text-xs text-center leading-tight",
                      field.value === "NON_VISIT"
                        ? "text-white dark:text-white"
                        : "text-slate-700 dark:text-slate-300",
                    )}
                  >
                    Non-Visit
                  </span>
                </div>
              </Button>
              <Button
                type="button"
                variant={field.value === "VISIT" ? "default" : "outline"}
                onClick={() => form.setValue("job_type", "VISIT")}
                className={cn(
                  "h-24 rounded-2xl font-bold transition-all relative overflow-hidden group border-2 cursor-pointer",
                  field.value === "VISIT"
                    ? "border-primary shadow-lg shadow-primary/25 scale-[1.02] bg-primary hover:bg-primary"
                    : "border-slate-200 dark:border-white/10 hover:border-primary/50 hover:bg-slate-50 dark:hover:bg-white/5",
                )}
              >
                <div className="flex flex-col items-center gap-2 relative z-10">
                  <MapPin
                    className={cn(
                      "w-6 h-6 transition-colors",
                      field.value === "VISIT"
                        ? "text-white dark:text-white"
                        : "text-slate-400 group-hover:text-primary",
                    )}
                  />
                  <span
                    className={cn(
                      "text-[10px] sm:text-xs text-center leading-tight",
                      field.value === "VISIT"
                        ? "text-white dark:text-white"
                        : "text-slate-700 dark:text-slate-300",
                    )}
                  >
                    Visit
                  </span>
                </div>
              </Button>
            </div>
            <FormMessage />
          </FormItem>
        )}
      />

      {/* Visit Info (Conditional) */}
      {jobType === "VISIT" && (
        <div className="pt-6 mt-6 border-t border-slate-200 dark:border-white/10 space-y-4 animate-in fade-in zoom-in-95 duration-300">
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="w-5 h-5 text-primary" />
            <div>
              <h4 className="text-sm font-black uppercase tracking-widest text-slate-900 dark:text-white">
                Informasi Visit
              </h4>
              <p className="text-[10px] text-slate-500">
                Detail lokasi dan waktu kunjungan
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="location"
              render={() => {
                const locations = form.watch("location") || [];
                const times = form.watch("visit_time") || [];

                return (
                  <FormItem className="md:col-span-2">
                    <FormLabel className="text-sm font-bold text-slate-900 dark:text-white">
                      Jadwal & Lokasi Visit
                    </FormLabel>
                    <p className="text-xs text-slate-500 mb-2">
                      Tambahkan lokasi beserta waktu visit secara bersamaan agar
                      jelas keterkaitannya.
                    </p>
                    <FormControl>
                      <div className="space-y-3">
                        {/* Mapped Pairs */}
                        {locations.map((loc, i) => (
                          <div
                            key={i}
                            className="flex justify-between items-center p-4 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl animate-in fade-in slide-in-from-top-2 duration-200"
                          >
                            <div className="space-y-1">
                              <div className="flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-slate-200">
                                <MapPin className="w-4 h-4 text-slate-400 shrink-0" />{" "}
                                <span>{loc}</span>
                              </div>
                              <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                                <Clock className="w-4 h-4 text-slate-400 shrink-0" />{" "}
                                <span>
                                  {times[i]
                                    ? (() => {
                                        const d = new Date(times[i]);
                                        if (isNaN(d.getTime())) return times[i];
                                        const tanggal = new Intl.DateTimeFormat(
                                          "id-ID",
                                          {
                                            weekday: "long",
                                            day: "numeric",
                                            month: "long",
                                            year: "numeric",
                                          },
                                        ).format(d);
                                        const jam = d.toLocaleTimeString(
                                          "id-ID",
                                          {
                                            hour: "2-digit",
                                            minute: "2-digit",
                                            hour12: false,
                                          },
                                        );
                                        return `${tanggal} • ${jam} WIB`;
                                      })()
                                    : "Waktu tidak ditentukan"}
                                </span>
                              </div>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleRemoveVisit(i)}
                              className="text-rose-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10 shrink-0"
                            >
                              Hapus
                            </Button>
                          </div>
                        ))}

                        {/* Location Dropdown Selector */}
                        <div className="mt-4 p-4 bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/10 rounded-2xl space-y-4">
                          <div className="flex items-center gap-2 mb-1">
                            <Building2 className="w-4 h-4 text-primary" />
                            <span className="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-widest">
                              Pilih Lokasi
                            </span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {/* Province */}
                            <div className="space-y-1.5">
                              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                Provinsi
                              </label>
                              <LocationCombobox
                                value={locProvince}
                                onChange={setLocProvince}
                                options={provinces?.data || []}
                                placeholder="Pilih Provinsi"
                                searchPlaceholder="Cari provinsi..."
                              />
                            </div>

                            {/* City / Regency */}
                            <div className="space-y-1.5">
                              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                Kota / Kabupaten
                              </label>
                              <LocationCombobox
                                value={locRegency}
                                onChange={setLocRegency}
                                options={regencies?.data || []}
                                placeholder="Pilih Kota/Kabupaten"
                                searchPlaceholder="Cari kota/kabupaten..."
                                disabled={!locProvince}
                                isLoading={isLoadingRegencies}
                              />
                            </div>

                            {/* District */}
                            <div className="space-y-1.5">
                              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                Kecamatan
                              </label>
                              <LocationCombobox
                                value={locDistrict}
                                onChange={setLocDistrict}
                                options={districts?.data || []}
                                placeholder="Pilih Kecamatan"
                                searchPlaceholder="Cari kecamatan..."
                                disabled={!locRegency}
                                isLoading={isLoadingDistricts}
                              />
                            </div>

                            {/* Village */}
                            <div className="space-y-1.5">
                              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                Kelurahan / Desa
                              </label>
                              <LocationCombobox
                                value={locVillage}
                                onChange={setLocVillage}
                                options={villages?.data || []}
                                placeholder="Pilih Kelurahan/Desa"
                                searchPlaceholder="Cari kelurahan/desa..."
                                disabled={!locDistrict}
                                isLoading={isLoadingVillages}
                              />
                            </div>
                          </div>

                          {/* Detail Address */}
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                              Detail Alamat (Opsional)
                            </label>
                            <Input
                              placeholder="Nama jalan, nomor gedung, lantai, dll..."
                              value={locDetail}
                              onChange={(e) => setLocDetail(e.target.value)}
                              className="bg-slate-50/50 dark:bg-white/5 h-11 rounded-xl border-slate-200 dark:border-white/10"
                            />
                          </div>

                          {/* Time + Add Button */}
                          <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-slate-100 dark:border-white/5">
                            <div className="flex-1 space-y-1.5">
                              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                Waktu Visit
                              </label>
                              <Input
                                type="datetime-local"
                                value={tempTime}
                                onChange={(e) => setTempTime(e.target.value)}
                                className="bg-slate-50/50 dark:bg-white/5 h-11 rounded-xl border-slate-200 dark:border-white/10"
                              />
                            </div>
                            <div className="flex items-end">
                              <Button
                                type="button"
                                onClick={handleAddVisit}
                                disabled={!canAddVisit}
                                className="h-11 w-full sm:w-auto font-bold bg-primary rounded-xl px-6 text-white cursor-pointer"
                              >
                                Tambah Visit
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                );
              }}
            />


          </div>
        </div>
      )}

      {/* Platforms */}
      <FormField
        control={form.control}
        name="social_media"
        render={({ field }) => (
          <FormItem className="space-y-4">
            <FormLabel className="text-xs font-bold tracking-widest uppercase opacity-70">
              Platform & Tipe Konten (Matching dengan Profil Talent)
            </FormLabel>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SOCIAL_GROUPS.map((group) => {
                const Icon = group.icon;
                const isAnySelected = group.types.some((t) =>
                  field.value?.includes(t.id),
                );

                return (
                  <div
                    key={group.platform}
                    className={cn(
                      "flex flex-col rounded-2xl border-2 transition-all duration-300 overflow-hidden bg-white dark:bg-white/5",
                      isAnySelected
                        ? "border-primary/20 bg-primary/5 dark:bg-primary/5"
                        : "border-slate-100 dark:border-white/5",
                    )}
                  >
                    {/* Group Header */}
                    <div className="p-4 flex items-center gap-3 border-b border-slate-100 dark:border-white/5 bg-slate-50/50 dark:bg-white/[0.02]">
                      <div
                        className={cn(
                          "p-2 rounded-xl text-white shadow-sm",
                          group.color,
                        )}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="font-black text-sm tracking-tight text-slate-900 dark:text-white uppercase">
                        {group.platform}
                      </span>
                    </div>

                    {/* Content Types */}
                    <div className="p-4 flex flex-wrap gap-2">
                      {group.types.map((type) => {
                        const isSelected = field.value?.includes(type.id);
                        return (
                          <button
                            key={type.id}
                            type="button"
                            onClick={() => togglePlatform(type.id)}
                            className={cn(
                              "px-4 py-2 rounded-lg text-xs font-bold transition-all border-2 select-none cursor-pointer",
                              isSelected
                                ? "bg-slate-900 border-slate-900 text-white shadow-md dark:bg-white dark:border-white dark:text-slate-900"
                                : "bg-white dark:bg-white/5 border-slate-100 dark:border-white/10 text-slate-500 hover:border-primary/30 hover:text-primary",
                            )}
                          >
                            {type.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
