"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { AgencyStats } from "@/features/agency/components/agency-stats";
import { JobStatusChart } from "@/features/agency/components/job-status-chart";
import { PaymentBreakdownChart } from "@/features/agency/components/payment-breakdown-chart";

export default function ClientDashboard() {
  return (
    <div className="space-y-5 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Client Dashboard
          </h1>
          <p className="text-slate-400 mt-1">
            Welcome back. Here is the summary of your campaigns as a Brand/Client.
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
            className="cursor-pointer text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 shadow-lg shadow-emerald-500/20 font-bold text-[12px] h-11 px-6 rounded-xl"
          >
            <Link href="/client/job-saya/create">
              <Plus className="w-4 h-4 mr-2" /> Add Project
            </Link>
          </Button>
        </div>
      </div>

      {/* Reusing agency stats for now, pending client-specific API/components */}
      <AgencyStats />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <JobStatusChart />
        <PaymentBreakdownChart />
      </div>
    </div>
  );
}
