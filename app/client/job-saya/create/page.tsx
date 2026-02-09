'use client';

import { CreateJobWizard } from '@/features/jobs/components/create-job-wizard';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function CreateJobPage() {
  return (
    <div className="w-full max-w-6xl mx-auto py-8 space-y-8 transition-all duration-300">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/client/job-saya" className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 transition-colors">
             <ArrowLeft className="w-5 h-5 text-slate-500 dark:text-white" />
        </Link>
        <div>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Buat Project Baru</h1>
            <p className="text-slate-500 dark:text-slate-400 font-medium">Isi detail campaign Anda secara lengkap.</p>
        </div>
      </div>

      <div className="bg-white dark:bg-[#12121a] rounded-2xl border border-slate-200 dark:border-white/5 shadow-sm p-8 min-h-[600px]">
         <CreateJobWizard />
      </div>
    </div>
  );
}
