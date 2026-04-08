"use client";

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { Loader2, AlertCircle, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { agencyService } from "@/services/agency-service";
import { TalentForm } from "@/features/agency/components/talent-form";

export default function EditTalentPage() {
  const { id } = useParams();
  const router = useRouter();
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
          Loading talent data...
        </p>
      </div>
    );
  }

  if (error || !talent) {
    return (
      <div className="p-8 text-center bg-rose-50 rounded-[32px] border border-rose-100 dark:bg-rose-500/5 dark:border-rose-500/20 mt-8">
        <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-4" />
        <h3 className="text-lg font-bold text-rose-900 dark:text-rose-100 mb-2">
          Talent Not Found
        </h3>
        <p className="text-rose-600 dark:text-rose-400 text-sm mb-6">
          The talent you are trying to edit might have been deleted or is
          unavailable.
        </p>
        <Button
          onClick={() => router.back()}
          variant="outline"
          className="gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to List
        </Button>
      </div>
    );
  }

  return (
    <div className="pt-1">
      <div className="mb-4">
        <Button
          variant="ghost"
          onClick={() => router.push("/agency/management-talent")}
          className="group flex items-center gap-2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 transition-colors w-fit pl-0 hover:bg-transparent cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5 transition-transform group-hover:text-primary" />
          <span className="font-medium group-hover:text-primary">
            Back to Management
          </span>
        </Button>
      </div>
      <TalentForm initialData={talent} isEdit />
    </div>
  );
}
