import { STEPS } from "./constants";
import { StepItem } from "./step-item";

interface StepIndicatorProps {
  step: number;
}

export function StepIndicator({ step }: StepIndicatorProps) {
  return (
    <div className="flex items-center justify-between px-2">
      {STEPS.map((s, i) => (
        <StepItem
          key={s.id}
          {...s}
          currentStep={step}
          isLast={i === STEPS.length - 1}
        />
      ))}
    </div>
  );
}
