"use client";

import { useQuery } from "@tanstack/react-query";
import { jobService } from "@/services/job-service";
import { Bar, BarChart, XAxis, YAxis, CartesianGrid, Cell } from "recharts";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { Loader2, BarChart3 } from "lucide-react";
import type { Job } from "@/types";

const STATUS_COLORS: Record<string, string> = {
  Draft: "#94a3b8",
  "Contract Signed": "#3b82f6",
  "DP Received": "#818cf8",
  Active: "#10b981",
  Running: "#f59e0b",
  "Full Payment": "#06b6d4",
  Completed: "#8b5cf6",
};

const chartConfig = {
  count: { label: "Projects" },
  Draft: { label: "Draft", color: STATUS_COLORS.Draft },
  "Contract Signed": {
    label: "Contract Signed",
    color: STATUS_COLORS["Contract Signed"],
  },
  "DP Received": { label: "DP Received", color: STATUS_COLORS["DP Received"] },
  Active: { label: "Active", color: STATUS_COLORS.Active },
  Running: { label: "Running", color: STATUS_COLORS.Running },
  "Full Payment": {
    label: "Full Payment",
    color: STATUS_COLORS["Full Payment"],
  },
  Completed: { label: "Completed", color: STATUS_COLORS.Completed },
} satisfies ChartConfig;

const statusMap: Record<string, string> = {
  DRAFT: "Draft",
  CONTRACT_SIGNED: "Contract Signed",
  DP_RECEIVED: "DP Received",
  ACTIVE: "Active",
  RUNNING: "Running",
  PAID: "Full Payment",
  COMPLETED: "Completed",
};

export function JobStatusChart() {
  const { data: jobs, isLoading } = useQuery<Job[]>({
    queryKey: ["client-jobs"],
    queryFn: () => jobService.getAll(),
  });

  if (isLoading) {
    return (
      <Card className="lg:col-span-2 bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 backdrop-blur-sm">
        <CardContent className="flex items-center justify-center h-[300px]">
          <Loader2 className="w-8 h-8 animate-spin text-slate-400" />
        </CardContent>
      </Card>
    );
  }

  // Count jobs by status
  const statusCounts: Record<string, number> = {};
  jobs?.forEach((job) => {
    const label = statusMap[job.status];
    if (label) {
      statusCounts[label] = (statusCounts[label] || 0) + 1;
    }
  });

  const chartData = Object.values(statusMap).map((label) => ({
    status: label,
    count: statusCounts[label] || 0,
    color: STATUS_COLORS[label],
  }));

  // Filter out zero-count if we have data, otherwise show all
  const hasData = chartData.some((d) => d.count > 0);
  const displayData = hasData
    ? chartData.filter((d) => d.count > 0)
    : chartData;

  const totalJobs = jobs?.length || 0;

  return (
    <Card className="lg:col-span-2 bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-base font-bold">
              <BarChart3 className="w-4 h-4 text-primary" />
              Job Status Overview
            </CardTitle>
            <CardDescription className="text-slate-500 mt-1">
              Distribusi {totalJobs} project berdasarkan status
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[250px] w-full">
          <BarChart
            data={displayData}
            margin={{ top: 5, right: 10, left: -10, bottom: 5 }}
          >
            <CartesianGrid
              vertical={false}
              strokeDasharray="3 3"
              stroke="hsl(var(--border))"
              strokeOpacity={0.5}
            />
            <XAxis
              dataKey="status"
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11, fontWeight: 600 }}
              interval={0}
              angle={-15}
              textAnchor="end"
              height={50}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11 }}
              allowDecimals={false}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Bar dataKey="count" radius={[6, 6, 0, 0]} maxBarSize={48}>
              {displayData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
