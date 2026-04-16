"use client";

import { useEffect, useState } from "react";
import { Form } from "@/components/ui/form";
import { Loader2 } from "lucide-react";
import { useProfileForm } from "@/features/profile/hooks/use-profile-form";

// Import Modular Sections
import { PICInfoSection } from "./components/pic-info-section";
import { BusinessInfoSection } from "./components/business-info-section";
import { AddressSection } from "./components/address-section";

export function ProfileForm() {
  const [mounted, setMounted] = useState(false);
  const {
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
  } = useProfileForm();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || (isLoadingProfile && !hasInitialized)) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <Loader2 className="h-10 w-10 animate-spin text-indigo-600" />
        <p className="text-sm text-slate-500 font-medium animate-pulse">
          Memuat data profil...
        </p>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        {/* Left Column - Account Info Sidebar */}
        <div className="lg:col-span-4 space-y-6 sticky top-6">
          <PICInfoSection form={form} />
        </div>

        {/* Right Column - Business & Address Details */}
        <div className="lg:col-span-8 space-y-8">
          <BusinessInfoSection form={form} />
          
          <AddressSection
            form={form}
            provinces={provinces}
            regencies={regencies}
            districts={districts}
            villages={villages}
            isLoadingRegencies={isLoadingRegencies}
            isLoadingDistricts={isLoadingDistricts}
            isLoadingVillages={isLoadingVillages}
            isLoading={isLoading}
          />
        </div>
      </form>
    </Form>
  );
}
