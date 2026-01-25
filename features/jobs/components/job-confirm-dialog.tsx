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
  values: JobFormValues | null;
  title: string;
  description: string;
  confirmLabel?: string;
}

export function JobConfirmDialog({
  isOpen,
  onOpenChange,
  onConfirm,
  isLoading,
  values,
  title,
  description,
  confirmLabel = "Ya, Konfirmasi"
}: JobConfirmDialogProps) {
  if (!values) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md bg-white dark:bg-[#0B0E14] border-primary/10 rounded-3xl p-8">
        <DialogHeader>
          <DialogTitle className="text-2xl font-black tracking-tighter text-slate-900 dark:text-white">
            {title}
          </DialogTitle>
          <DialogDescription className="text-slate-500 dark:text-slate-400 font-medium">
            {description}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="space-y-1 text-sm">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Judul Project</span>
            <p className="font-bold text-slate-900 dark:text-white leading-tight">{values.title}</p>
          </div>

          <div className="space-y-1 text-sm">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Deskripsi</span>
            <p className="font-medium text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
              {values.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Mulai</span>
              <p className="font-bold text-slate-900 dark:text-white leading-tight tracking-tight italic">
                {values.start_date || '-'}
              </p>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Deadline</span>
              <p className="font-bold text-slate-900 dark:text-white leading-tight tracking-tight italic">
                {values.end_date || '-'}
              </p>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5">
            <div className="space-y-1">
              <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">Total Budget</span>
              <p className="text-lg font-black text-slate-900 dark:text-white tracking-tighter">
                Rp {values.total_amount.toLocaleString()}
              </p>
            </div>
            <div className="mt-2 pt-2 border-t border-slate-200/50 dark:border-white/5 flex justify-between items-center text-[10px]">
              <span className="font-bold text-slate-400 uppercase tracking-widest">DP 50% Dibutuhkan</span>
              <span className="font-black text-primary">Rp {(values.total_amount / 2).toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isLoading}
            className="rounded-xl h-12 font-bold border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 cursor-pointer"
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
