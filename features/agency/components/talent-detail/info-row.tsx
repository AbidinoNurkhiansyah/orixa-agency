import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface InfoRowProps {
  icon: LucideIcon;
  label: string;
  value: string | number | undefined;
  mono?: boolean;
  capitalize?: boolean;
}

export const InfoRow = ({
  icon: Icon,
  label,
  value,
  mono,
  capitalize: cap,
}: InfoRowProps) =>
  value ? (
    <div className="flex items-center justify-between py-2.5 border-b border-slate-50 dark:border-white/5 last:border-0">
      <div className="flex items-center gap-2.5 text-slate-500 dark:text-slate-400">
        <Icon className="w-3.5 h-3.5" />
        <span className="text-xs font-medium">{label}</span>
      </div>
      <span
        className={cn(
          "text-sm font-semibold text-slate-900 dark:text-white text-right max-w-[60%] truncate",
          mono && "font-mono",
          cap && "capitalize",
        )}
      >
        {value}
      </span>
    </div>
  ) : null;
