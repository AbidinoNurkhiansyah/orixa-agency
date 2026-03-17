"use client";

import { motion } from "framer-motion";
import { BadgeCheck, LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StepItemProps {
  id: number;
  title: string;
  icon: LucideIcon;
  currentStep: number;
  isLast: boolean;
}

export function StepItem({
  id,
  title,
  icon: Icon,
  currentStep,
  isLast,
}: StepItemProps) {
  const isActive = currentStep === id;
  const isCompleted = currentStep > id;

  return (
    <div className="flex items-center flex-1 last:flex-none group">
      <div className="flex flex-col items-center gap-2 relative z-10">
        <div
          className={cn(
            "w-8 h-8 md:w-10 md:h-10 rounded-xl md:rounded-2xl flex items-center justify-center border-2 transition-all duration-500",
            isActive
              ? "bg-primary border-primary text-white shadow-lg shadow-primary/20 scale-110"
              : isCompleted
                ? "bg-emerald-500 border-emerald-500 text-white"
                : "bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-400",
          )}
        >
          {isCompleted ? (
            <BadgeCheck className="w-4 h-4 md:w-5 md:h-5" />
          ) : (
            <Icon className="w-3.5 h-3.5 md:w-4 md:h-4" />
          )}
        </div>
        <span
          className={cn(
            "text-[10px] font-black uppercase tracking-widest whitespace-nowrap hidden md:block",
            isActive ? "text-primary" : "text-slate-400",
          )}
        >
          {title}
        </span>
      </div>
      {!isLast && (
        <div className="flex-1 h-[2px] mx-2 md:mx-4 bg-slate-100 dark:bg-white/5 relative top-[-4px] md:top-[-11px]">
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: isCompleted ? "100%" : "0%" }}
            className="h-full bg-emerald-500 transition-all duration-500"
          />
        </div>
      )}
    </div>
  );
}
