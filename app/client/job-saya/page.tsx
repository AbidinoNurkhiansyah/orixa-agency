"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ClientJobsPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Client Jobs</h1>
          <p className="text-slate-400 mt-1">
            Manage and monitor your project requests.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            asChild
            className="text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 shadow-lg shadow-emerald-500/20 font-bold text-[12px] h-11 px-6 rounded-xl"
          >
            <Link href="/client/job-saya/create">
              <Plus className="w-4 h-4 mr-2" /> Add Project
            </Link>
          </Button>
        </div>
      </div>
      <div className="bg-white/5 border border-white/10 rounded-xl p-8 text-center text-slate-400">
        Job list is currently empty or under construction.
      </div>
    </div>
  );
}
