import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Loader2, CheckCircle2 } from "lucide-react";
import { JobFormValues } from "@/features/jobs/schemas/job-schema";

interface JobConfirmDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  isLoading: boolean;
  values?: JobFormValues | null;
  title: string;
  description: string;
  confirmLabel?: string;
}

export function JobConfirmDialog({
  isOpen,
  onOpenChange,
  onConfirm,
  isLoading,
  title,
  description,
  confirmLabel = "Ya, Konfirmasi"
}: JobConfirmDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md bg-white dark:bg-[#0B0E14] border-primary/10 rounded-3xl p-8">
        <DialogHeader className="space-y-3 pb-4">
          <div className="mx-auto w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-2">
            <CheckCircle2 className="w-6 h-6 text-primary" />
          </div>
          <DialogTitle className="text-2xl font-black tracking-tighter text-slate-900 dark:text-white text-center">
            {title}
          </DialogTitle>
          <DialogDescription className="text-slate-500 dark:text-slate-400 font-medium text-center text-sm leading-relaxed">
            {description}
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-3 pt-6 border-t border-slate-100 dark:border-white/5">
          <Button
            variant="ghost"
            onClick={() => onOpenChange(false)}
            disabled={isLoading}
            className="rounded-xl h-12 font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5 cursor-pointer"
          >
            Batal
          </Button>
          <Button
            onClick={onConfirm}
            disabled={isLoading}
            className="rounded-xl h-12 font-bold bg-primary hover:brightness-110 shadow-lg shadow-primary/20 text-white transition-all active:scale-[0.98] cursor-pointer"
          >
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <CheckCircle2 className="mr-2 h-4 w-4" />
            )}
            {confirmLabel}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
