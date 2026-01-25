"use client";

import React, { useState } from 'react';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Loader2, Send } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { jobService } from "@/services/job-service";
import { jobSchema, JobFormValues } from "@/features/jobs/schemas/job-schema";
import { JobFormFields } from "./job-form-fields";
import { JobConfirmDialog } from "./job-confirm-dialog";
import { SubmitHandler } from "react-hook-form";

interface CreateJobFormProps {
  onSuccess?: () => void;
}

export function CreateJobForm({ onSuccess }: CreateJobFormProps) {
  const queryClient = useQueryClient();
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [tempValues, setTempValues] = useState<JobFormValues | null>(null);

  const form = useForm<JobFormValues>({
    resolver: zodResolver(jobSchema),
    defaultValues: {
      title: "",
      description: "",
      total_amount: 0,
      start_date: "",
      end_date: "",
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
      await jobService.create(tempValues);
      
      toast.success("Project Berhasil Diajukan!", {
        description: "Kami akan segera meninjau pengajuan Anda.",
      });
      
      form.reset();
      setIsOpen(false);
      queryClient.invalidateQueries({ queryKey: ['client-jobs'] });
      onSuccess?.();
    } catch (error: any) {
      console.error("Error creating job:", error);
      toast.error("Gagal mengirim pengajuan", {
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

          <Button 
            type="submit" 
            disabled={isLoading}
            className="cursor-pointer w-full h-12 rounded-xl font-bold bg-gradient-to-r from-primary to-blue-600 hover:brightness-110 shadow-lg shadow-primary/20 text-[14px] text-white transition-all active:scale-[0.98]"
          >
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Send className="mr-2 h-4 w-4" />
            )}
            Kirim Pengajuan
          </Button>
        </form>
      </Form>

      <JobConfirmDialog
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        onConfirm={handleConfirm}
        isLoading={isLoading}
        values={tempValues}
        title="Konfirmasi Pengajuan"
        description="Mohon periksa kembali detail project Anda sebelum dikirim ke sistem."
        confirmLabel="Ya, Kirim"
      />
    </div>
  );
}
