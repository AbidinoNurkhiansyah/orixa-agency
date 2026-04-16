"use client";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Building2, Zap, MapPin, Loader2 } from "lucide-react";
import { StepProps } from "./types";
import { locationService } from "@/services/location-service";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useCallback, useRef } from "react";
import { LocationCombobox } from "@/components/ui/location-combobox";

export function StepAgency({ form }: StepProps) {
  const debounceTimers = useRef<Record<string, NodeJS.Timeout>>({});

  const handleChange = useCallback(
    (fieldName: string, fieldOnChange: (...event: any[]) => void) =>
      (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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

  const selectedProvince = form.watch("province");
  const selectedRegency = form.watch("regency");
  const selectedDistrict = form.watch("district");

  // Location Queries
  const { data: provinces } = useQuery({
    queryKey: ["provinces"],
    queryFn: () => locationService.getProvinces(),
  });

  const provinceCode = provinces?.data?.find(
    (p) => p.name === selectedProvince,
  )?.code;

  const { data: regencies, isLoading: isLoadingRegencies } = useQuery({
    queryKey: ["regencies", provinceCode],
    queryFn: () => locationService.getRegencies(provinceCode!),
    enabled: !!provinceCode,
  });

  const regencyCode = regencies?.data?.find(
    (r) => r.name === selectedRegency,
  )?.code;

  const { data: districts, isLoading: isLoadingDistricts } = useQuery({
    queryKey: ["districts", regencyCode],
    queryFn: () => locationService.getDistricts(regencyCode!),
    enabled: !!regencyCode,
  });

  const districtCode = districts?.data?.find(
    (d) => d.name === selectedDistrict,
  )?.code;

  const { data: villages, isLoading: isLoadingVillages } = useQuery({
    queryKey: ["villages", districtCode],
    queryFn: () => locationService.getVillages(districtCode!),
    enabled: !!districtCode,
  });

  // Reset children on parent change
  useEffect(() => {
    const subscription = form.watch((value, { name, type }) => {
      if (type !== "change") return;

      if (name === "province") {
        form.setValue("regency", "");
        form.setValue("district", "");
        form.setValue("village", "");
      } else if (name === "regency") {
        form.setValue("district", "");
        form.setValue("village", "");
      } else if (name === "district") {
        form.setValue("village", "");
      }
    });
    return () => subscription.unsubscribe();
  }, [form]);

  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        <FormField
          control={form.control}
          name="companyName"
          render={({ field }) => (
            <FormItem className="space-y-1">
              <FormLabel className="text-[10px] font-black uppercase tracking-wider ml-1">
                Legal Name
              </FormLabel>
              <div className="relative group">
                <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                <FormControl>
                  <Input
                    placeholder="PT. Orixa"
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
          name="brandName"
          render={({ field }) => (
            <FormItem className="space-y-1">
              <FormLabel className="text-[10px] font-black uppercase tracking-wider ml-1 flex items-center gap-1">
                Agency Name
              </FormLabel>
              <div className="relative group">
                <Zap className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                <FormControl>
                  <Input
                    placeholder="Orixa Agency"
                    {...field}
                    value={field.value || ""}
                    onChange={handleChange(field.name, field.onChange)}
                    className="pl-10 h-10 rounded-xl text-xs"
                  />
                </FormControl>
              </div>
              <FormMessage className="text-[9px]" />
            </FormItem>
          )}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <FormField
          control={form.control}
          name="province"
          render={({ field }) => (
            <FormItem className="space-y-1">
              <FormLabel className="text-[10px] font-black uppercase tracking-wider ml-1">
                Province
              </FormLabel>
              <FormControl>
                <LocationCombobox
                  value={field.value || ""}
                  onChange={(val) => {
                    field.onChange(val);
                    if (form.formState.errors.province) {
                      form.trigger("province");
                    }
                  }}
                  options={provinces?.data || []}
                  placeholder="Select Province"
                />
              </FormControl>
              <FormMessage className="text-[9px]" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="regency"
          render={({ field }) => (
            <FormItem className="space-y-1">
              <FormLabel className="text-[10px] font-black uppercase tracking-wider ml-1">
                City / Regency
              </FormLabel>
              <FormControl>
                <LocationCombobox
                  value={field.value || ""}
                  onChange={(val) => {
                    field.onChange(val);
                    if (form.formState.errors.regency) {
                      form.trigger("regency");
                    }
                  }}
                  options={regencies?.data || []}
                  placeholder="Select Regency"
                  disabled={!selectedProvince}
                  isLoading={isLoadingRegencies}
                />
              </FormControl>
              <FormMessage className="text-[9px]" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="district"
          render={({ field }) => (
            <FormItem className="space-y-1">
              <FormLabel className="text-[10px] font-black uppercase tracking-wider ml-1">
                District
              </FormLabel>
              <FormControl>
                <LocationCombobox
                  value={field.value || ""}
                  onChange={(val) => {
                    field.onChange(val);
                    if (form.formState.errors.district) {
                      form.trigger("district");
                    }
                  }}
                  options={districts?.data || []}
                  placeholder="Select District"
                  disabled={!selectedRegency}
                  isLoading={isLoadingDistricts}
                />
              </FormControl>
              <FormMessage className="text-[9px]" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="village"
          render={({ field }) => (
            <FormItem className="space-y-1">
              <FormLabel className="text-[10px] font-black uppercase tracking-wider ml-1">
                Village
              </FormLabel>
              <FormControl>
                <LocationCombobox
                  value={field.value || ""}
                  onChange={(val) => {
                    field.onChange(val);
                    if (form.formState.errors.village) {
                      form.trigger("village");
                    }
                  }}
                  options={villages?.data || []}
                  placeholder="Select Village"
                  disabled={!selectedDistrict}
                  isLoading={isLoadingVillages}
                />
              </FormControl>
              <FormMessage className="text-[9px]" />
            </FormItem>
          )}
        />
      </div>

      <FormField
        control={form.control}
        name="address"
        render={({ field }) => (
          <FormItem className="space-y-1">
            <FormLabel className="text-[10px] font-black uppercase tracking-wider ml-1">
              Detailed Address
            </FormLabel>
            <div className="relative group">
              <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
              <FormControl>
                <Input
                  placeholder="Street name, house number, etc..."
                  {...field}
                  onChange={handleChange(field.name, field.onChange)}
                  className="pl-10 h-10 rounded-xl text-xs bg-white dark:bg-white/5 border-slate-200 dark:border-white/10"
                />
              </FormControl>
            </div>
            <FormMessage className="text-[9px]" />
          </FormItem>
        )}
      />

    </>
  );
}
