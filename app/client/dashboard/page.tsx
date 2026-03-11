"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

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

      {/* Mocking stats for now, since client-specific APIs are pending */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "Active Projects", value: "2", color: "text-purple-400", bg: "bg-purple-400/10" },
          { title: "Pending Briefs", value: "1", color: "text-blue-400", bg: "bg-blue-400/10" },
          { title: "Completed", value: "5", color: "text-emerald-400", bg: "bg-emerald-400/10" },
          { title: "Pending Payment", value: "Rp 15.000.000", color: "text-amber-400", bg: "bg-amber-400/10" }
        ].map((stat, i) => (
          <div key={i} className="rounded-xl border border-white/10 bg-white/5 p-4 flex flex-col justify-center">
            <h3 className="text-sm font-medium text-slate-400">{stat.title}</h3>
            <p className="text-xl lg:text-2xl font-bold mt-2">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 rounded-xl border border-white/10 bg-white/5 p-6 h-[350px] flex items-center justify-center">
          <p className="text-slate-500 font-medium">Job Status Chart (Client View Coming Soon)</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/5 p-6 h-[350px] flex items-center justify-center">
          <p className="text-slate-500 font-medium">Payment Chart (Coming Soon)</p>
        </div>
      </div>
    </div>
  );
}
