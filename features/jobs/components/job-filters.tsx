"use client";

import * as React from "react";
import { Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

interface JobFiltersProps {
  statusFilter: string;
  setStatusFilter: (value: string) => void;
  searchQuery: string;
  setSearchQuery: (value: string) => void;
}

export const JobFilters = ({
  statusFilter,
  setStatusFilter,
  searchQuery,
  setSearchQuery,
}: JobFiltersProps) => {
  return (
    <div className="flex flex-nowrap items-center justify-end gap-2 sm:gap-3 w-full border-b pb-3 md:pb-0 md:border-none border-slate-100 dark:border-white/5 min-w-0">
      <div className="relative flex-1 md:flex-none md:w-64 group min-w-0">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
        <Input
          placeholder="Cari nama project..."
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          className="pl-10 h-10 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5 rounded-xl focus-visible:ring-primary/20 text-sm text-slate-900 dark:text-white placeholder:text-slate-400"
        />
      </div>

      <div className="w-auto">
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5 text-slate-500 hover:text-primary hover:bg-primary/5 hover:border-primary/20 transition-all cursor-pointer shadow-sm flex items-center justify-center p-0 [&>svg:last-child]:hidden">
            <Filter className="w-4 h-4" />
            <span className="sr-only">
              <SelectValue placeholder="Status" />
            </span>
          </SelectTrigger>
          <SelectContent className="rounded-xl bg-white dark:bg-[#12121a] border-slate-100 dark:border-white/10 shadow-xl">
            <SelectItem value="ALL" className="hover:text-white">
              All Projects
            </SelectItem>
            <SelectItem value="DRAFT" className="hover:text-white">
              Draft
            </SelectItem>
            <SelectItem value="CONTRACT_SIGNED" className="hover:text-white">
              Contract Signed
            </SelectItem>
            <SelectItem value="DP_RECEIVED" className="hover:text-white">
              DP Received
            </SelectItem>
            <SelectItem value="ACTIVE" className="hover:text-white">
              Active
            </SelectItem>
            <SelectItem value="RUNNING" className="hover:text-white">
              Running
            </SelectItem>
            <SelectItem value="PAID" className="hover:text-white">
              Full Payment
            </SelectItem>
            <SelectItem value="COMPLETED" className="hover:text-white">
              Completed
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button
        asChild
        className="cursor-pointer flex-shrink-0 text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 shadow-lg shadow-purple-500/20 font-bold text-[11px] md:text-[12px] h-10 md:h-11 px-3 md:px-6 rounded-xl"
      >
        <Link href="/agency/job-saya/create">
          <Plus className="w-4 h-4 mr-1 md:mr-2" /> <span className="hidden sm:inline">Add Project</span><span className="sm:hidden">Add</span>
        </Link>
      </Button>
    </div>
  );
};
