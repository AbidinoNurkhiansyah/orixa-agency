import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface MetricCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  subValue: string;
  color: string;
  iconBg?: string;
}

export function MetricCard({
  icon: Icon,
  label,
  value,
  subValue,
  color,
  iconBg,
}: MetricCardProps) {
  return (
    <div className="group p-5 rounded-2xl bg-white dark:bg-white/5 border border-slate-100 dark:border-white/10 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-[transform,box-shadow] duration-300">
      <div className="flex items-center gap-4">
        <div
          className={cn(
            "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110 shadow-inner",
            iconBg || "bg-slate-100 dark:bg-white/10",
          )}
        >
          <Icon className={cn("w-6 h-6", color)} />
        </div>
        <div className="min-w-0 space-y-2">
          <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-0.5 leading-none">
            {label}
          </p>
          <p className="text-sm font-black text-slate-900 dark:text-white tracking-tight truncate leading-tight">
            {value}
          </p>
          <p className="text-[8px] font-bold text-slate-400 uppercase mt-0.5 opacity-60 group-hover:opacity-100 transition-opacity leading-none">
            {subValue}
          </p>
        </div>
      </div>
    </div>
  );
}
