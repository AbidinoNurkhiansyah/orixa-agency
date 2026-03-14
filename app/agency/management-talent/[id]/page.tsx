"use client";

import * as React from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { Loader2, AlertCircle } from "lucide-react";
import { agencyService } from "@/services/agency-service";
import { TalentForm } from "@/features/agency/components/talent-form";

export default function EditTalentPage() {
  const { id } = useParams();
  const talentId = parseInt(id as string);

  const {
    data: talent,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["agency-talent", talentId],
    queryFn: () => agencyService.getTalentById(talentId),
    enabled: !!talentId,
  });

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
        <p className="text-slate-500 font-bold animate-pulse text-sm tracking-widest">
          Memuat data talent...
        </p>
      </div>
    );
  }

  if (error || !talent) {
    return (
      <div className="p-8 text-center bg-rose-50 rounded-[32px] border border-rose-100 dark:bg-rose-500/5 dark:border-rose-500/20">
        <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-4" />
        <h3 className="text-lg font-bold text-rose-900 dark:text-rose-100 mb-2">
          Talent tidak ditemukan
        </h3>
        <p className="text-rose-600 dark:text-rose-400 text-sm mb-6">
          Data talent yang Anda cari mungkin sudah dihapus atau tidak tersedia.
        </p>
      </div>
    );
  }

  return (
    <div className="pt-1">
      <TalentForm initialData={talent} isEdit />
    </div>
  );
}
