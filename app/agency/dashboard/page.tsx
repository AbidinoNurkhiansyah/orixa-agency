"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { AgencyStats } from "@/features/agency/components/agency-stats";
import { JobStatusChart } from "@/features/agency/components/job-status-chart";
import { PaymentBreakdownChart } from "@/features/agency/components/payment-breakdown-chart";

export default function AgencyDashboard() {
  return (
    <div className="space-y-5 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Dashboard Overview
          </h1>
          <p className="text-slate-400 mt-1">
            Selamat datang kembali. Berikut adalah ringkasan kampanye Anda.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            className="bg-white/5 border-white/10 hover:bg-white/10 h-11 px-6 rounded-xl font-bold text-xs"
          >
            Export Report
          </Button>
          <Button
            asChild
            className="cursor-pointer text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 shadow-lg shadow-purple-500/20 font-bold text-[12px] h-11 px-6 rounded-xl"
          >
            <Link href="/agency/job-saya/create">
              <Plus className="w-4 h-4 mr-2" /> Add Project
            </Link>
          </Button>
        </div>
      </div>

      <AgencyStats />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <JobStatusChart />
        <PaymentBreakdownChart />
      </div>
    </div>
  );
}
