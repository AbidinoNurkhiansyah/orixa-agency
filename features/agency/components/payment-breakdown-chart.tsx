"use client";

import { useQuery } from "@tanstack/react-query";
import { jobService } from "@/services/job-service";
import { Pie, PieChart, Cell, Label } from "recharts";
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
import { Loader2, PieChart as PieChartIcon } from "lucide-react";
import type { Job } from "@/types";
import React from "react";

const COLORS = {
  "DP Received": "hsl(239, 84%, 67%)",
  "Full Payment": "hsl(187, 72%, 50%)",
  Pending: "hsl(215, 14%, 65%)",
};

const chartConfig = {
  amount: {
    label: "Amount",
  },
  "DP Received": {
    label: "DP Received",
    color: COLORS["DP Received"],
  },
  "Full Payment": {
    label: "Full Payment",
    color: COLORS["Full Payment"],
  },
  Pending: {
    label: "Pending",
    color: COLORS["Pending"],
  },
} satisfies ChartConfig;

export function PaymentBreakdownChart() {
  const { data: jobs, isLoading } = useQuery<Job[]>({
    queryKey: ["client-jobs"],
    queryFn: () => jobService.getAll(),
  });

  if (isLoading) {
    return (
      <Card className="bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 backdrop-blur-sm">
        <CardContent className="flex items-center justify-center h-[300px]">
          <Loader2 className="w-8 h-8 animate-spin text-slate-400" />
        </CardContent>
      </Card>
    );
  }

  // Calculate payment breakdown
  let dpReceived = 0;
  let fullPayment = 0;
  let pending = 0;

  jobs?.forEach((job) => {
    const total =
      typeof job.total_amount === "number"
        ? job.total_amount
        : parseFloat(String(job.total_amount)) || 0;
    if (job.status === "PAID" || job.status === "COMPLETED") {
      fullPayment += total;
    } else if (
      job.status === "DP_RECEIVED" ||
      job.status === "ACTIVE" ||
      job.status === "RUNNING"
    ) {
      dpReceived += total;
    } else {
      pending += total;
    }
  });

  const chartData = [
    { name: "DP Received", value: dpReceived, fill: COLORS["DP Received"] },
    { name: "Full Payment", value: fullPayment, fill: COLORS["Full Payment"] },
    { name: "Pending", value: pending, fill: COLORS["Pending"] },
  ].filter((d) => d.value > 0);

  const totalAmount = dpReceived + fullPayment + pending;
  const formattedTotal = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(totalAmount);

  // If all zero, show placeholder
  if (chartData.length === 0) {
    chartData.push({ name: "Pending", value: 1, fill: COLORS["Pending"] });
  }

  return (
    <Card className="bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base font-bold">
          <PieChartIcon className="w-4 h-4 text-primary" />
          Payment Breakdown
        </CardTitle>
        <CardDescription className="text-slate-500">
          Ringkasan pembayaran dari semua project
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square h-[200px]"
        >
          <PieChart>
            <ChartTooltip
              content={
                <ChartTooltipContent
                  formatter={(value, name) => {
                    const formatted = new Intl.NumberFormat("id-ID", {
                      style: "currency",
                      currency: "IDR",
                      maximumFractionDigits: 0,
                    }).format(value as number);
                    return (
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-muted-foreground">{name}</span>
                        <span className="font-bold tabular-nums">
                          {formatted}
                        </span>
                      </div>
                    );
                  }}
                  hideLabel
                />
              }
            />
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              innerRadius={60}
              outerRadius={85}
              strokeWidth={3}
              stroke="hsl(var(--background))"
              paddingAngle={3}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) - 8}
                          className="fill-foreground text-lg font-bold"
                        >
                          {jobs?.length || 0}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 10}
                          className="fill-muted-foreground text-[10px]"
                        >
                          Projects
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>

        {/* Legend */}
        <div className="mt-4 space-y-2">
          {[
            {
              label: "DP Received",
              value: dpReceived,
              color: COLORS["DP Received"],
            },
            {
              label: "Full Payment",
              value: fullPayment,
              color: COLORS["Full Payment"],
            },
            { label: "Pending", value: pending, color: COLORS["Pending"] },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between text-sm"
            >
              <div className="flex items-center gap-2">
                <div
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-slate-500 dark:text-slate-400 text-xs font-medium">
                  {item.label}
                </span>
              </div>
              <span className="font-bold text-xs text-slate-700 dark:text-slate-200 tabular-nums">
                {new Intl.NumberFormat("id-ID", {
                  style: "currency",
                  currency: "IDR",
                  maximumFractionDigits: 0,
                }).format(item.value)}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
