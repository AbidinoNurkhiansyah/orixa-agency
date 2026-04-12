'use client';

import * as React from 'react';
import { MoreHorizontal, MessageCircle, Edit2, Trash2, Lock } from 'lucide-react';
import Link from 'next/link';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { jobService } from '@/services/job-service';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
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

interface ActionCellProps {
  job: Job;
  isAdmin?: boolean;
  basePath?: string;
}

export const ActionCell = ({ job, isAdmin = false, basePath }: ActionCellProps) => {
  const queryClient = useQueryClient();
  const [showDeleteDialog, setShowDeleteDialog] = React.useState(false);
  const isDraft = job.status === 'DRAFT';

  const deleteMutation = useMutation({
    mutationFn: (id: number) => jobService.delete(id),
    onSuccess: () => {
      toast.success("Project berhasil dibatalkan");
      queryClient.invalidateQueries({ queryKey: isAdmin ? ['admin-jobs'] : ['client-jobs'] });
      setShowDeleteDialog(false);
    },
    onError: (error: any) => {
      toast.error(error.message || "Gagal membatalkan project");
    }
  });

  const baseRoute = basePath || (isAdmin ? '/admin/semua-job' : '/client/job-saya');

  return (
    <div onClick={(e) => e.stopPropagation()}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button 
            variant="outline" 
            className="h-8 w-8 p-0 border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/10 rounded-full transition-all shadow-sm flex items-center justify-center cursor-pointer"
          >
            <span className="sr-only">Open menu</span>
            <MoreHorizontal className="h-4 w-4 text-slate-500" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="rounded-xl bg-white dark:bg-[#12121a] border-slate-200 dark:border-white/10 shadow-xl min-w-[170px] p-1.5 p-y-2">
          
          <Link href={isAdmin ? `/admin/chats/${job.job_id}` : `${baseRoute}/${job.job_id}/chat`}>
            <DropdownMenuItem className="text-xs font-semibold cursor-pointer rounded-lg px-3 py-2 hover:bg-purple-50 dark:hover:bg-primary/10 transition-colors group">
              <MessageCircle className="w-3.5 h-3.5 mr-2 text-slate-400 group-hover:text-primary transition-colors" />
              <span className="group-hover:text-primary">Chat Room Client</span>
            </DropdownMenuItem>
          </Link>

          <DropdownMenuSeparator className="my-1 bg-slate-100 dark:bg-white/5" />

          {isDraft ? (
            <>
              <Link href={`${baseRoute}/${job.job_id}/edit`}>
                <DropdownMenuItem className="text-xs font-semibold cursor-pointer rounded-lg px-3 py-2 hover:bg-slate-50 hover:text-white dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/5 group">
                  <Edit2 className="w-3.5 h-3.5 mr-2 text-slate-400 group-hover:text-white" />
                  Edit Project
                </DropdownMenuItem>
              </Link>

              <DropdownMenuItem 
                onSelect={() => setShowDeleteDialog(true)}
                className="text-xs font-semibold cursor-pointer rounded-lg px-3 py-2 text-rose-500 focus:text-rose-600 focus:bg-rose-50 dark:focus:bg-rose-500/10 group"
              >
                <Trash2 className="w-3.5 h-3.5 mr-2 text-rose-400 group-hover:text-rose-600" />
                Batalkan Project
              </DropdownMenuItem>
            </>
          ) : (
            <div className="px-2 py-2 space-y-1">
              <div className="flex items-center gap-1.5 mb-1 px-1">
                 <Lock className="w-3 h-3 text-slate-400" />
                 <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Project Terkunci</span>
              </div>
              <DropdownMenuItem disabled className="text-xs font-semibold rounded-lg px-2 py-1.5 opacity-40 cursor-not-allowed">
                Edit Project
              </DropdownMenuItem>
              <DropdownMenuItem disabled className="text-xs font-semibold rounded-lg px-2 py-1.5 opacity-40 cursor-not-allowed">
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
