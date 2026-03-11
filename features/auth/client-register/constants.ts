import { Mail, Building2, IdCard, Lock, ShieldCheck, Zap, User } from "lucide-react";

export const STEPS = [
  { id: 1, title: "Account", icon: Mail },
  { id: 2, title: "Client", icon: Building2 },
  { id: 3, title: "Contact", icon: IdCard },
] as const;

export const BRANDING_STEPS = {
  1: {
    icon: Lock,
    iconColor: "text-primary",
    bgColor: "bg-primary/20",
    title: "Secured",
    description: "Set up business credentials. We protect your data with encryption."
  },
  2: {
    icon: Building2,
    iconColor: "text-emerald-400",
    bgColor: "bg-emerald-500/20",
    title: "Profile",
    description: "Tell us about your brand/company. A detailed profile helps in matching."
  },
  3: {
    icon: User,
    iconColor: "text-amber-400",
    bgColor: "bg-amber-500/20",
    title: "Contact",
    description: "Provide information for the person who will manage campaigns."
  }
} as const;
