"use client";

import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { locationService } from "@/services/location-service";

export const profileSchema = z.object({
  username: z.string().min(3, "Username minimal 3 karakter"),
  email: z.string().email("Email tidak valid"),
  company_name: z.string().min(2, "Nama perusahaan minimal 2 karakter"),
  brand_name: z.string().optional(),
  instagram_link: z
    .string()
    .url("Must be a valid URL")
    .optional()
    .or(z.literal("")),
  phone: z
    .string()
    .min(12, "Minimal 10 digit")
    .max(14, "Maksimal 12 digit"),
  province: z.string().optional(),
  regency: z.string().optional(),
  district: z.string().optional(),
  village: z.string().optional(),
  address: z.string().optional(),
  pic_name: z.string().min(2, "Nama PIC minimal 2 karakter"),
  pic_role: z.string().optional(),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;

export const formatPhone = (val: string) => {
  const clean = val.replace(/\D/g, "").slice(0, 12);
  const match = clean.match(/.{1,4}/g);
  return match ? match.join("-") : clean;
};

export function useProfileForm() {
  const queryClient = useQueryClient();
  const { data: session, update: updateSession } = useSession();
  const [isLoading, setIsLoading] = useState(false);
  const [hasInitialized, setHasInitialized] = useState(false);

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      username: "",
      email: "",
      company_name: "",
      brand_name: "",
      instagram_link: "",
      phone: "",
      province: "",
      regency: "",
      district: "",
      village: "",
      address: "",
      pic_name: "",
      pic_role: "",
    },
  });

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

  // Fetch Profile Data directly from API for source of truth
  const { data: profileData, isLoading: isLoadingProfile } = useQuery({
    queryKey: ["user-profile"],
    queryFn: async () => {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api"}/profile`,
        {
          headers: {
            Authorization: `Bearer ${(session as any)?.accessToken}`,
          },
        },
      );
      if (!response.ok) throw new Error("Failed to fetch profile");
      return response.json();
    },
    enabled: !!(session as any)?.accessToken,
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

  // Initial Form Populate
  useEffect(() => {
    if (profileData?.user && !hasInitialized) {
      const user = profileData.user;
      const profile = user.client_profile || user.clientProfile || {};

      form.reset({
        username: user.username || "",
        email: user.email || "",
        company_name: profile.company_name || "",
        brand_name: profile.brand_name || "",
        instagram_link: profile.instagram_link || "",
        phone: formatPhone(profile.phone || ""),
        province: profile.province || "",
        regency: profile.regency || "",
        district: profile.district || "",
        village: profile.village || "",
        address: profile.address || "",
        pic_name: profile.pic_name || "",
        pic_role: profile.pic_role || "",
      });
      setHasInitialized(true);
    }
  }, [profileData, form, hasInitialized]);

  async function onSubmit(data: ProfileFormValues) {
    setIsLoading(true);
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api"}/profile`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${(session as any)?.accessToken}`,
          },
          body: JSON.stringify({
            ...data,
            phone: data.phone.replace(/\D/g, ""),
          }),
        },
      );

      if (!response.ok) {
        throw new Error("Gagal memperbarui profil");
      }

      const result = await response.json();

      await queryClient.invalidateQueries({ queryKey: ["user-profile"] });

      await updateSession({
        ...session,
        user: {
          ...session?.user,
          name: result.user.username,
          email: result.user.email,
          client_profile: result.user.client_profile,
        },
      });

      toast.success("Profil berhasil diperbarui!");
    } catch (error) {
      console.error(error);
      toast.error("Terjadi kesalahan saat memperbarui profil");
    } finally {
      setIsLoading(false);
    }
  }

  return {
    form,
    onSubmit,
    isLoading,
    isLoadingProfile,
    hasInitialized,
    provinces,
    regencies,
    districts,
    villages,
    isLoadingRegencies,
    isLoadingDistricts,
    isLoadingVillages,
  };
}
