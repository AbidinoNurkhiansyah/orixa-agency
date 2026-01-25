"use client";

import React, { useState } from 'react';
import { useForm } from "react-hook-form";
import { Job } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Loader2, Save } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { jobService } from "@/services/job-service";
import { jobSchema, JobFormValues } from "@/features/jobs/schemas/job-schema";
import { JobFormFields } from "./job-form-fields";
import { JobConfirmDialog } from "./job-confirm-dialog";
import { SubmitHandler } from "react-hook-form";

interface EditJobFormProps {
  job: Job; 
}

export function EditJobForm({ job }: EditJobFormProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [tempValues, setTempValues] = useState<JobFormValues | null>(null);

  const form = useForm<JobFormValues>({
    resolver: zodResolver(jobSchema),
    defaultValues: {
      title: job.title || "",
      description: job.description || "",
      total_amount: job.total_amount || 0,
      start_date: job.start_date || "",
      end_date: job.end_date || "",
    },
  });

  const onSubmit: SubmitHandler<JobFormValues> = (values) => {
    setTempValues(values);
    setIsOpen(true);
  };

  const handleConfirm = async () => {
    if (!tempValues) return;
    
    setIsLoading(true);
    try {
      await jobService.update(job.job_id, tempValues);
      
      toast.success("Project Berhasil Diperbarui!", {
        description: "Perubahan Anda telah disimpan.",
      });
      
      setIsOpen(false);
      queryClient.invalidateQueries({ queryKey: ['client-jobs'] });
      queryClient.invalidateQueries({ queryKey: ['job', job.job_id] });
      router.push('/client/job-saya');
    } catch (error: any) {
      console.error("Error updating job:", error);
      toast.error("Gagal memperbarui project", {
        description: error.response?.data?.message || "Terjadi kesalahan sistem.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <JobFormFields form={form} isLoading={isLoading} />

          <div className="flex gap-4 pt-2">
            <Button 
              type="button"
              variant="outline"
              onClick={() => router.back()}
              disabled={isLoading}
              className="flex-1 h-12 rounded-xl font-bold border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 cursor-pointer hover:bg-transparent"
            >
              Batal
            </Button>
            <Button 
              type="submit" 
              disabled={isLoading}
              className="flex-[2] cursor-pointer h-12 rounded-xl font-bold bg-primary hover:brightness-110 shadow-lg shadow-primary/20 text-white transition-all active:scale-[0.98]"
            >
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Save className="mr-2 h-4 w-4" />
              )}
              Simpan Perubahan
            </Button>
          </div>
        </form>
      </Form>

      <JobConfirmDialog
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        onConfirm={handleConfirm}
        isLoading={isLoading}
        values={tempValues}
        title="Konfirmasi Update"
        description={`Simpan perubahan pada project ${job.title}?`}
        confirmLabel="Ya, Simpan"
      />
    </div>
  );
}
