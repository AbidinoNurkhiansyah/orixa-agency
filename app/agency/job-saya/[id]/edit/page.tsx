"use client";

import * as React from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Loader2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { jobService } from "@/services/job-service";
import { CreateJobWizard } from "@/features/jobs/components/create-job-wizard";

export default function EditJobPage() {
  const params = useParams();
  const router = useRouter();
  const jobId = params.id ? parseInt(params.id as string) : null;

  const {
    data: job,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["job", jobId],
    queryFn: () => jobService.getById(jobId!),
    enabled: !!jobId,
  });

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-1 tracking-tighter">
            Edit Project
          </h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium text-sm">
            Sesuaikan detail project Anda sebelum diproses lebih lanjut.
          </p>
        </div>

        <Button
          variant="ghost"
          onClick={() => router.back()}
          className="cursor-pointer w-fit p-0 h-auto hover:bg-transparent hover:text-primary text-slate-500 dark:text-slate-400 font-bold text-xs uppercase tracking-widest flex items-center gap-2 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Kembali ke Daftar
        </Button>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center min-h-[400px] gap-4 bg-white dark:bg-white/5 rounded-[32px] border border-slate-100 dark:border-white/5">
          <Loader2 className="w-10 h-10 animate-spin text-primary" />
          <p className="text-slate-500 font-bold animate-pulse text-sm uppercase tracking-widest">
            Mengambil Data Project...
          </p>
        </div>
      ) : error || !job ? (
        <div className="p-12 text-center bg-rose-50 rounded-[32px] border border-rose-100 dark:bg-rose-500/5 dark:border-rose-500/20">
          <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-rose-900 dark:text-rose-100 mb-2">
            Project Tidak Ditemukan
          </h3>
          <p className="text-rose-600 dark:text-rose-400 text-sm mb-6">
            Pastikan ID project benar atau coba lagi nanti.
          </p>
          <Button
            onClick={() => router.back()}
            variant="outline"
            className="rounded-xl border-rose-200 text-rose-600 hover:bg-rose-100"
          >
            Kembali
          </Button>
        </div>
      ) : (
        <div className="bg-white dark:bg-[#12121a] rounded-2xl border border-slate-200 dark:border-white/5 shadow-sm p-8 min-h-[600px]">
          <CreateJobWizard isEdit={true} job={job} basePath="/agency/job-saya" />
        </div>
      )}
    </div>
  );
}
