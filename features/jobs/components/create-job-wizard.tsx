"use client";

import React, { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Loader2, Send, ChevronRight, ChevronLeft, Check } from "lucide-react";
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
import { cn } from "@/lib/utils";

const STEPS = [
  { id: 1, title: "Basic Info", component: StepBasicInfo },
  { id: 2, title: "Timeline", component: StepTimeline },
  { id: 3, title: "Targeting", component: StepTargeting },
  { id: 4, title: "Details", component: StepDetails },
];

import { Job } from "@/types";

interface CreateJobWizardProps {
  isEdit?: boolean;
  job?: Job;
}

export function CreateJobWizard({ isEdit = false, job }: CreateJobWizardProps) {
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
        (job?.gender_target === ("FEMALE" as any)
          ? "ALL"
          : job?.gender_target) || "ALL",
      influencer_categories: job?.influencer_categories || [],
      campaign_about: job?.campaign_about || job?.description || "",
      sow: job?.sow || "",
      benefits: (job?.benefits as any) || [],
      related_links: (job?.related_links as any) || [],
      caption_rules: job?.caption_rules || "",
      location: (job?.location as any) || [],
      visit_time: (job?.visit_time as any) || [],
      talent_domicile: (job?.talent_domicile as any) || [],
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
          fieldsToValidate.push("location", "visit_time", "talent_domicile");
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
      if (isEdit && job) {
        await jobService.update(job.job_id, tempValues);
        toast.success("Project Berhasil Diperbarui!", {
          description: "Perubahan Anda telah disimpan.",
        });
      } else {
        await jobService.create(tempValues);
        toast.success("Project Berhasil Diajukan!", {
          description: "Kami akan segera meninjau detail project Anda.",
        });
      }

      form.reset();
      queryClient.invalidateQueries({ queryKey: ["client-jobs"] });
      if (isEdit && job) {
        queryClient.invalidateQueries({ queryKey: ["job", job.job_id] });
      }
      router.push("/client/job-saya");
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
      <div className="mb-8 bg-background/80 backdrop-blur-lg py-4 border-b border-white/5 rounded-t-2xl px-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">
              Step {currentStep} of {STEPS.length}
            </p>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {isEdit ? "Edit Project" : "Buat Project Baru"} -{" "}
              {STEPS[currentStep - 1].title}
            </h2>
          </div>
          <div className="flex gap-2">
            {STEPS.map((s) => (
              <div
                key={s.id}
                className={cn(
                  "w-3 h-3 rounded-full transition-all duration-300",
                  s.id === currentStep
                    ? "bg-primary scale-125"
                    : s.id < currentStep
                      ? "bg-emerald-500"
                      : "bg-slate-200 dark:bg-white/10",
                )}
              />
            ))}
          </div>
        </div>
        <div className="h-1 w-full bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-blue-600 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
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
                className="rounded-xl h-12 px-8 font-bold bg-gradient-to-r from-primary to-blue-600 text-white shadow-lg shadow-primary/25 hover:brightness-110 cursor-pointer"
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
