import {
  Clock,
  CheckCircle2,
  AlertCircle,
  FileText,
  CreditCard,
  Briefcase,
} from "lucide-react";

export function StatusRocketIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.39 1.24-1.01 1.5-1.55" />
      <path d="M11.5 9.5 7 14" />
      <path d="M16 5c1.33 1.33 1.33 3.67 0 5L11.5 14.5c-1.33 1.33-3.67 1.33-5 0l2.5-2.5 1.5-1.5 2.5-2.5L16 5Z" />
      <path d="M9 14.5A10 10 0 0 1 18.5 5" />
      <path d="M9.5 9.5 14 5" />
    </svg>
  );
}

export const statusConfig: Record<
  string,
  { label: string; color: string; icon: any }
> = {
  DRAFT: {
    label: "Draft",
    color: "bg-slate-500/10 text-slate-500 border-slate-500/20",
    icon: Clock,
  },
  CONTRACT_SIGNED: {
    label: "Contract Signed",
    color: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    icon: FileText,
  },
  DP_RECEIVED: {
    label: "DP Received",
    color: "bg-indigo-500/10 text-indigo-500 border-indigo-500/20",
    icon: CreditCard,
  },
  ACTIVE: {
    label: "Active",
    color: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    icon: Briefcase,
  },
  RUNNING: {
    label: "Running",
    color: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    icon: StatusRocketIcon,
  },
  PAID: {
    label: "Full Payment",
    color: "bg-cyan-500/10 text-cyan-500 border-cyan-500/20",
    icon: CheckCircle2,
  },
  COMPLETED: {
    label: "Completed",
    color: "bg-primary/10 text-primary border-primary/20",
    icon: CheckCircle2,
  },
  CANCELLED: {
    label: "Cancelled",
    color: "bg-red-500/10 text-red-500 border-red-500/20",
    icon: AlertCircle,
  },
};
