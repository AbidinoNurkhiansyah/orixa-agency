"use client";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { MapPin, Loader2, Save } from "lucide-react";
import { LocationCombobox } from "@/components/ui/location-combobox";
import { UseFormReturn } from "react-hook-form";
import { ProfileFormValues } from "@/features/profile/hooks/use-profile-form";

interface AddressSectionProps {
  form: UseFormReturn<ProfileFormValues>;
  provinces: any;
  regencies: any;
  districts: any;
  villages: any;
  isLoadingRegencies: boolean;
  isLoadingDistricts: boolean;
  isLoadingVillages: boolean;
  isLoading: boolean;
}

export function AddressSection({
  form,
  provinces,
  regencies,
  districts,
  villages,
  isLoadingRegencies,
  isLoadingDistricts,
  isLoadingVillages,
  isLoading,
}: AddressSectionProps) {
  return (
    <Card className="rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-white dark:bg-[#12121a] dark:border-white/10">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-bold flex items-center gap-2 text-slate-900 dark:text-white">
          <MapPin className="h-5 w-5 text-primary" />
          Alamat Kantor
        </CardTitle>
        <CardDescription className="text-slate-500">
          Lokasi fisik operasional bisnis Anda
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-x-4 gap-y-4">
          <FormField
            control={form.control}
            name="province"
            render={({ field }) => (
              <FormItem className="space-y-1.5">
                <FormLabel className="text-[11px] font-bold uppercase tracking-wider text-slate-500 ml-0.5">
                  Provinsi
                </FormLabel>
                <FormControl>
                  <LocationCombobox
                    value={field.value || ""}
                    onChange={field.onChange}
                    options={provinces?.data || []}
                    placeholder="Pilih Provinsi"
                  />
                </FormControl>
                <FormMessage className="text-[10px]" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="regency"
            render={({ field }) => (
              <FormItem className="space-y-1.5">
                <FormLabel className="text-[11px] font-bold uppercase tracking-wider text-slate-500 ml-0.5">
                  Kota / Kabupaten
                </FormLabel>
                <FormControl>
                  <LocationCombobox
                    value={field.value || ""}
                    onChange={field.onChange}
                    options={regencies?.data || []}
                    placeholder="Pilih Kota"
                    disabled={!form.watch("province")}
                    isLoading={isLoadingRegencies}
                  />
                </FormControl>
                <FormMessage className="text-[10px]" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="district"
            render={({ field }) => (
              <FormItem className="space-y-1.5">
                <FormLabel className="text-[11px] font-bold uppercase tracking-wider text-slate-500 ml-0.5">
                  Kecamatan
                </FormLabel>
                <FormControl>
                  <LocationCombobox
                    value={field.value || ""}
                    onChange={field.onChange}
                    options={districts?.data || []}
                    placeholder="Pilih Kecamatan"
                    disabled={!form.watch("regency")}
                    isLoading={isLoadingDistricts}
                  />
                </FormControl>
                <FormMessage className="text-[10px]" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="village"
            render={({ field }) => (
              <FormItem className="space-y-1.5">
                <FormLabel className="text-[11px] font-bold uppercase tracking-wider text-slate-500 ml-0.5">
                  Desa / Kelurahan
                </FormLabel>
                <FormControl>
                  <LocationCombobox
                    value={field.value || ""}
                    onChange={field.onChange}
                    options={villages?.data || []}
                    placeholder="Pilih Desa"
                    disabled={!form.watch("district")}
                    isLoading={isLoadingVillages}
                  />
                </FormControl>
                <FormMessage className="text-[10px]" />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="address"
          render={({ field }) => (
            <FormItem className="space-y-1.5">
              <FormLabel className="text-[11px] font-bold uppercase tracking-wider text-slate-500 ml-0.5">
                Alamat Lengkap
              </FormLabel>
              <FormControl>
                <Textarea
                  {...field}
                  placeholder="jl. contoh No. 123..."
                  className="min-h-[100px] rounded-xl bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 focus:ring-0 focus:border-indigo-600 transition-all resize-none placeholder:text-slate-400"
                />
              </FormControl>
              <FormMessage className="text-[10px]" />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          disabled={isLoading}
          className="w-full h-11 rounded-xl bg-primary hover:bg-primary/80 text-white font-bold shadow-sm transition-all active:scale-[0.98] mt-2 cursor-pointer"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Menyimpan...
            </>
          ) : (
            <>
              <Save className="mr-2 h-4 w-4" />
              Simpan Perubahan
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
}
