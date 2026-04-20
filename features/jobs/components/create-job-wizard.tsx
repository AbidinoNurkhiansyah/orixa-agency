"use client";

import React, { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { jobService } from "@/services/job-service";
import { jobSchema, JobFormValues } from "@/features/jobs/schemas/job-schema";
import { JobConfirmDialog } from "@/features/jobs/components/job-confirm-dialog";

// Steps
import { StepBasicInfo } from "./wizard/step-1-basic";
import { StepTimeline } from "./wizard/step-2-timeline";
import { StepTargeting } from "./wizard/step-3-targeting";
import { StepDetails } from "./wizard/step-4-details";
import { StepIndicator } from "./wizard/step-indicator";
import {
  FileText,
  CalendarDays,
  Target,
  LayoutList,
  ChevronLeft,
  ChevronRight,
  Send,
  Loader2,
  Check,
} from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = [
  { id: 1, title: "Basic Info", icon: FileText, component: StepBasicInfo },
  { id: 2, title: "Timeline", icon: CalendarDays, component: StepTimeline },
  { id: 3, title: "Targeting", icon: Target, component: StepTargeting },
  { id: 4, title: "Details", icon: LayoutList, component: StepDetails },
];

import { Job } from "@/types";

interface CreateJobWizardProps {
  isEdit?: boolean;
  job?: Job;
  basePath?: string;
}

export function CreateJobWizard({
  isEdit = false,
  job,
  basePath = "/client/job-saya",
}: CreateJobWizardProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [tempValues, setTempValues] = useState<JobFormValues | null>(null);

  const processDate = (dateStr?: string) => {
    if (!dateStr) return "";
    return dateStr.split("T")[0];
  };

  const form = useForm<JobFormValues>({
    resolver: zodResolver(jobSchema),
    mode: "onChange",
    defaultValues: {
      job_type: job?.job_type || "NON_VISIT",
      title: job?.title || "",
      social_media: job?.social_media || [],
      total_amount: job?.total_amount ? Number(job.total_amount) : 0,
      registration_start_date: processDate(job?.registration_start_date),
      registration_end_date: processDate(job?.registration_end_date),
      campaign_start_date: processDate(job?.campaign_start_date),
      campaign_end_date: processDate(job?.campaign_end_date),
      post_start_date: processDate(job?.post_start_date),
      post_end_date: processDate(job?.post_end_date),
      age_min: job?.age_min ? Number(job.age_min) : 18,
      age_max: job?.age_max ? Number(job.age_max) : 35,
      niche: job?.niche || "",
      gender_target:
        (job?.gender_target?.toLowerCase() as JobFormValues["gender_target"]) ||
        "all",
      influencer_categories: job?.influencer_categories || [],
      campaign_about: job?.campaign_about || job?.description || "",
      sow: job?.sow || "",
      benefits: (job?.benefits as any) || [],
      related_links: (job?.related_links as any) || [],
      caption_rules: job?.caption_rules || "",
      location: (job?.location as any) || [],
      visit_time: (job?.visit_time as any) || [],
    },
  });

  const validateStep = async (step: number) => {
    let fieldsToValidate: (keyof JobFormValues)[] = [];

    switch (step) {
      case 1:
        fieldsToValidate = ["title", "social_media", "job_type"];
        break;
      case 2:
        fieldsToValidate = [
          "registration_start_date",
          "registration_end_date",
          "campaign_start_date",
          "campaign_end_date",
          "post_start_date",
          "post_end_date",
        ];
        break;
      case 3:
        fieldsToValidate = [
          "niche",
          "age_min",
          "age_max",
          "influencer_categories",
          "gender_target",
        ];
        if (form.getValues("job_type") === "VISIT") {
          fieldsToValidate.push("location", "visit_time");
        }
        break;
      case 4:
        fieldsToValidate = [
          "campaign_about",
          "sow",
          "benefits",
          "caption_rules",
        ];
        break;
    }

    // Trigger validation for each field individually
    await form.trigger(fieldsToValidate);

    // Only check if the current step's fields have errors
    const errors = form.formState.errors;
    const hasStepErrors = fieldsToValidate.some((field) => field in errors);
    return !hasStepErrors;
  };

  const handleNext = async () => {
    const isValid = await validateStep(currentStep);
    if (isValid) {
      setCurrentStep((prev) => Math.min(prev + 1, STEPS.length));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onSubmit = (values: JobFormValues) => {
    // Calculcate total amount from selected influencer categories dynamically
    const calculatedTotal = (values.influencer_categories || []).reduce(
      (acc, curr) => acc + (curr.count || 0) * (curr.fee || 0),
      0,
    );

    setTempValues({ ...values, total_amount: calculatedTotal });
    setIsConfirmOpen(true);
  };

  const handleConfirmSubmit = async () => {
    if (!tempValues) return;

    setIsLoading(true);
    try {
      let createdJobId: number | undefined;

      if (isEdit && job) {
        await jobService.update(job.job_id, tempValues);
        toast.success("Project Berhasil Diperbarui!", {
          description: "Perubahan Anda telah disimpan.",
        });
      } else {
        const newJob = await jobService.create(tempValues);
        createdJobId = newJob.job_id;
        toast.success("Project Berhasil Diajukan!", {
          description: "Kami akan segera meninjau detail project Anda.",
        });
      }

      form.reset();

      // Invalidate relevant queries
      const queryKeys = basePath.includes("admin")
        ? ["admin-jobs"]
        : basePath.includes("agency")
          ? ["agency-jobs"]
          : ["client-jobs"];

      queryClient.invalidateQueries({ queryKey: queryKeys });

      if (isEdit && job) {
        queryClient.invalidateQueries({ queryKey: ["job", job.job_id] });
        router.replace(`${basePath}/${job.job_id}`);
      } else if (createdJobId) {
        router.push(`${basePath}/${createdJobId}`);
      } else {
        router.push(basePath);
      }
    } catch (error: any) {
      console.error("Error submitting job:", error);
      toast.error(
        isEdit ? "Gagal memperbarui project" : "Gagal mengirim pengajuan",
        {
          description:
            error.response?.data?.message || "Terjadi kesalahan sistem.",
        },
      );
    } finally {
      setIsLoading(false);
      setIsConfirmOpen(false);
    }
  };

  const CurrentStepComponent = STEPS[currentStep - 1].component;
  const progress = (currentStep / STEPS.length) * 100;

  return (
    <div className="w-full">
      {/* Wizard Progress Header */}
      <div className="border-b border-slate-100 dark:border-white/5 bg-slate-50/50 dark:bg-white/[0.02] rounded-t-2xl mb-8">
        <div className="space-y-8">
          <StepIndicator step={currentStep} steps={STEPS} />
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                Step {currentStep} information
              </p>
              <h1 className="text-2xl md:text-3xl font-black tracking-tighter text-slate-900 dark:text-white leading-tight">
                {isEdit ? "Update Project" : "Create New Project"}
              </h1>
            </div>
          </div>
        </div>
      </div>

      <FormProvider {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit as any)}
          className="space-y-4"
        >
          {/* Step Content */}
          <div>
            <CurrentStepComponent />
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between pt-6 border-t border-slate-200 dark:border-white/5">
            <Button
              key="btn-back"
              type="button"
              variant="ghost"
              onClick={handleBack}
              disabled={currentStep === 1 || isLoading}
              className={cn(
                "rounded-xl h-12 px-8 text-slate-500 hover:text-slate-900 hover:text-white cursor-pointer",
                currentStep === 1 && "invisible",
              )}
            >
              <ChevronLeft className="w-4 h-4 mr-2" /> Kembali
            </Button>

            {currentStep < STEPS.length ? (
              <Button
                key="btn-next"
                type="button"
                onClick={handleNext}
                className="rounded-xl h-12 px-8 font-bold bg-slate-900 dark:bg-white text-white dark:text-black hover:bg-slate-800 dark:hover:bg-slate-200 cursor-pointer"
              >
                Selanjutnya <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button
                key="btn-submit"
                type="submit"
                disabled={isLoading}
                className="rounded-xl h-12 px-8 font-bold bg-primary text-white shadow-lg shadow-primary/25 hover:brightness-110 cursor-pointer"
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <Send className="w-4 h-4 mr-2" />
                )}
                {isEdit ? "Simpan Perubahan" : "Selesai & Kirim"}
              </Button>
            )}
          </div>
        </form>
      </FormProvider>

      <JobConfirmDialog
        isOpen={isConfirmOpen}
        onOpenChange={setIsConfirmOpen}
        onConfirm={handleConfirmSubmit}
        isLoading={isLoading}
        title={isEdit ? "Konfirmasi Perubahan" : "Konfirmasi Pengajuan"}
        description={
          isEdit
            ? "Simpan semua perubahan pada project ini?"
            : "Apakah Anda yakin ingin mengirimkan pengajuan project ini sekarang?"
        }
        confirmLabel={isEdit ? "Ya, Simpan" : "Ya, Submit Project"}
      />
    </div>
  );
}
