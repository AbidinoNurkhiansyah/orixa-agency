'use client';

import * as React from 'react';
import { MoreHorizontal } from 'lucide-react';
import Link from 'next/link';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { jobService } from '@/services/job-service';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import type { Job } from '@/types';

export const ActionCell = ({ job }: { job: Job }) => {
  const queryClient = useQueryClient();
  const [showDeleteDialog, setShowDeleteDialog] = React.useState(false);
  const isDraft = job.status === 'DRAFT';

  const deleteMutation = useMutation({
    mutationFn: (id: number) => jobService.delete(id),
    onSuccess: () => {
      toast.success("Project berhasil dibatalkan");
      queryClient.invalidateQueries({ queryKey: ['client-jobs'] });
      setShowDeleteDialog(false);
    },
    onError: (error: any) => {
      toast.error(error.message || "Gagal membatalkan project");
    }
  });

  return (
    <div onClick={(e) => e.stopPropagation()}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button 
            variant="outline" 
            className="h-8 w-8 p-0 border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/10 rounded-full transition-all shadow-sm"
          >
            <span className="sr-only">Open menu</span>
            <MoreHorizontal className="h-4 w-4 text-slate-500" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="rounded-xl bg-white dark:bg-[#12121a] border-slate-200 dark:border-white/10 shadow-xl min-w-[160px]">
          {isDraft ? (
            <>
              <Link href={`/client/job-saya/${job.job_id}/edit`}>
                <DropdownMenuItem className="text-xs font-semibold cursor-pointer rounded-xl px-3 py-2 hover:bg-slate-50 hover:text-white dark:hover:bg-white/5">
                  Edit Project
                </DropdownMenuItem>
              </Link>

              <DropdownMenuItem 
                onSelect={() => setShowDeleteDialog(true)}
                className="text-xs font-semibold cursor-pointer rounded-xl px-3 py-2 text-rose-500 focus:text-rose-600 focus:bg-rose-50 dark:focus:bg-rose-500/10"
              >
                Batalkan Project
              </DropdownMenuItem>
            </>
          ) : (
            <div className="px-2 py-1.5 space-y-1">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter px-1">Terkunci</div>
              <DropdownMenuItem disabled className="text-xs font-semibold rounded-xl px-2 py-1.5 opacity-40 cursor-not-allowed">
                Edit Project
              </DropdownMenuItem>
              <DropdownMenuItem disabled className="text-xs font-semibold rounded-xl px-2 py-1.5 opacity-40 cursor-not-allowed">
                Batalkan Project
              </DropdownMenuItem>
            </div>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent className="rounded-[24px] bg-white dark:bg-[#12121a] dark:border-white/10">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl font-bold dark:text-white">Batalkan Project?</AlertDialogTitle>
            <AlertDialogDescription className="text-slate-500 dark:text-slate-400">
              Tindakan ini tidak dapat dibatalkan. Project <strong>{job.title}</strong> akan dihapus permanen dari sistem.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-4">
            <AlertDialogCancel className="cursor-pointer rounded-xl border-slate-200 dark:border-white/10 dark:text-white hover:bg-slate-50 dark:hover:bg-white/5">
              Kembali
            </AlertDialogCancel>
            <AlertDialogAction 
              onClick={() => deleteMutation.mutate(job.job_id)}
              disabled={deleteMutation.isPending}
              className="cursor-pointer rounded-xl bg-rose-500 hover:bg-rose-600 text-white border-none font-bold shadow-lg shadow-rose-500/20"
            >
              {deleteMutation.isPending ? 'Membatalkan...' : 'Ya, Batalkan'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};
