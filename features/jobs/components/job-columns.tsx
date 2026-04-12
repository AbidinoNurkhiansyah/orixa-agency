"use client";

import * as React from "react";
import { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown } from "lucide-react";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { statusConfig } from "../constants/status-config";
import { ActionCell } from "./action-cell";
import { cn } from "@/lib/utils";
import type { Job } from "@/types";

export const getJobColumns = (
  isAdmin: boolean = false,
  basePath?: string,
): ColumnDef<Job>[] => [
  {
    id: "index",
    header: () => (
      <span className="font-bold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 w-full text-center block">
        No
      </span>
    ),
    cell: ({ row, table }) => {
      const index = table
        .getSortedRowModel()
        .flatRows.findIndex((r) => r.id === row.id);
      return (
        <span className="text-xs font-medium text-slate-500 w-full text-center block">
          {index + 1}
        </span>
      );
    },
  },
  {
    accessorKey: "title",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="p-0 h-auto font-bold text-xs uppercase tracking-wider rounded-none !bg-transparent !hover:bg-transparent !hover:text-current !shadow-none"
      >
        Project Name
        <ArrowUpDown className="ml-2 h-3 w-3" />
      </Button>
    ),
    cell: ({ row }) => {
      const job = row.original;

      return (
        <div className="flex items-center gap-3 py-1">
          <div className="flex flex-col">
            <span className="font-bold text-slate-900 dark:text-white line-clamp-1">
              {job.title}
            </span>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 line-clamp-1 max-w-[200px]">
              {job.campaign_about || job.description}
            </span>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "job_type",
    header: () => (
      <span className="font-bold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 w-full text-center block">
        Type
      </span>
    ),
    cell: ({ row }) => {
      const job = row.original;
      const isVisit = job.job_type === "VISIT";
      return (
        <div className="flex justify-center">
          <Badge
            className={cn(
              "font-bold text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-lg shadow-none border",
              isVisit
                ? "bg-blue-50 text-blue-600 border-blue-100 dark:bg-blue-500/10 dark:border-blue-500/20"
                : "bg-purple-50 text-purple-600 border-purple-100 dark:bg-purple-500/10 dark:border-purple-500/20",
            )}
          >
            {isVisit ? "Visit" : "Non-Visit"}
          </Badge>
        </div>
      );
    },
  },
  {
    accessorKey: "status",
    header: () => (
      <span className="font-bold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 w-full text-center block">
        Status
      </span>
    ),
    cell: ({ row }) => {
      const job = row.original;
      const config = statusConfig[job.status] || statusConfig.DRAFT;
      return (
        <div className="flex justify-center">
          <Badge
            className={`${config.color} border font-bold text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-lg shadow-none`}
          >
            {config.label}
          </Badge>
        </div>
      );
    },
    filterFn: (row, id, filterValue) => {
      if (filterValue === "ALL") return true;
      return row.getValue(id) === filterValue;
    },
  },
  {
    accessorKey: "total_amount",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="p-0 h-auto font-bold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 rounded-none !bg-transparent !hover:bg-transparent !hover:text-current !shadow-none ml-auto"
      >
        Budget
        <ArrowUpDown className="ml-2 h-3 w-3" />
      </Button>
    ),
    cell: ({ row }) => {
      const rawValue = row.getValue("total_amount");
      const amount =
        typeof rawValue === "number"
          ? rawValue
          : parseFloat(String(rawValue)) || 0;
      const formatted = new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
      }).format(amount);

      return (
        <div className="font-black text-slate-900 dark:text-white tracking-tighter text-right">
          {formatted}
        </div>
      );
    },
  },
  {
    accessorKey: "end_date",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="p-0 h-auto font-bold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 rounded-none !bg-transparent !hover:bg-transparent !hover:text-current !shadow-none mx-auto"
      >
        Deadline
        <ArrowUpDown className="ml-2 h-3 w-3" />
      </Button>
    ),
    cell: ({ row }) => {
      const date = row.original.end_date as string | undefined;
      return (
        <div className="text-xs font-bold text-slate-600 dark:text-slate-400 text-center">
          {date ? format(new Date(date), "dd MMM yyyy", { locale: id }) : "TBA"}
        </div>
      );
    },
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => (
      <ActionCell job={row.original} isAdmin={isAdmin} basePath={basePath} />
    ),
  },
];
