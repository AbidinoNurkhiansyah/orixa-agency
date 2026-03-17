"use client";

import { StepItem } from "./step-item";
import { LucideIcon } from "lucide-react";

interface Step {
  id: number;
  title: string;
  icon: LucideIcon;
}

interface StepIndicatorProps {
  step: number;
  steps: Step[];
}

export function StepIndicator({ step, steps }: StepIndicatorProps) {
  return (
    <div className="flex items-center justify-between px-2">
      <div className="flex items-center justify-between w-full gap-2 md:gap-4">
        {steps.map((s, i) => (
          <StepItem
            key={s.id}
            {...s}
            currentStep={step}
            isLast={i === steps.length - 1}
          />
        ))}
      </div>
    </div>
  );
}
