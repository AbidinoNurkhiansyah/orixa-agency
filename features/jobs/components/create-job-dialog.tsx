'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { CreateJobForm } from './create-job-form';

export function CreateJobDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="cursor-pointer text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 shadow-lg shadow-purple-500/20 font-bold text-[12px] h-11 px-6 rounded-xl">
          <Plus className="w-4 h-4" /> Ajukan Project Baru
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] rounded-[24px] border-none shadow-2xl p-0 overflow-hidden bg-white dark:bg-[#0f1117]">
        <div className="h-20 bg-gradient-to-r from-purple-500/10 to-blue-500/10 flex items-center px-8 border-b border-slate-100 dark:border-white/5">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold tracking-tight text-slate-800 dark:text-white">Ajukan Project Baru</DialogTitle>
            <DialogDescription className="text-slate-500 dark:text-slate-400 font-medium text-[11px]">
              Lengkapi detail project untuk mulai bekerja sama dengan Orixa
            </DialogDescription>
          </DialogHeader>
        </div>
        <div className="p-6">
          <CreateJobForm onSuccess={() => setOpen(false)} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
