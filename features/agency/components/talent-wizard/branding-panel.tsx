"use client";

import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";
import logoImg from "@/assets/images/orixa-logo.png";
import { Lock, Info, Share2, LucideIcon } from "lucide-react";

interface TalentBranding {
  icon: LucideIcon;
  iconColor: string;
  bgColor: string;
  title: string;
  description: string;
}

const TALENT_BRANDING: Record<number, TalentBranding> = {
  1: {
    icon: Lock,
    iconColor: "text-primary",
    bgColor: "bg-primary/20",
    title: "Secured Account",
    description:
      "Start by setting up the talent's secure access credentials and status.",
  },
  2: {
    icon: Info,
    iconColor: "text-emerald-400",
    bgColor: "bg-emerald-500/20",
    title: "Profile Identity",
    description:
      "Fill in personal details to build a comprehensive talent portfolio.",
  },
  3: {
    icon: Share2,
    iconColor: "text-amber-400",
    bgColor: "bg-amber-500/20",
    title: "Platform Statistics",
    description:
      "Add social media accounts to track performance and engagement.",
  },
};

interface TalentBrandingPanelProps {
  step: number;
}

export function TalentBrandingPanel({ step }: TalentBrandingPanelProps) {
  const branding =
    TALENT_BRANDING[step as keyof typeof TALENT_BRANDING] || TALENT_BRANDING[1];
  const Icon = branding.icon;

  return (
    <div className="hidden lg:flex flex-col justify-between p-10 bg-[#1E1B4B] text-white relative overflow-hidden h-full rounded-l-3xl">
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150" />
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[60%] h-[60%] bg-primary/10 rounded-full blur-[120px]" />

      <div className="relative z-10">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="p-2 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 group-hover:border-primary/50 transition-colors">
            <Image
              src={logoImg}
              alt="Orixa"
              width={28}
              height={28}
              className="group-hover:scale-110 transition-transform duration-500"
            />
          </div>
          <span className="text-xl font-black tracking-tighter">
            Orixa Digital Agency
          </span>
        </Link>
      </div>

      <div className="relative z-10 space-y-8">
        <div className="space-y-4">
          <h1 className="text-5xl font-black leading-[0.9] tracking-tight">
            Manage Your
            <br />
            <span className="text-primary">Talents.</span>
          </h1>
          <p className="text-white/60 text-base font-medium max-w-xs leading-relaxed">
            Organize and track your influencer roster with precise data and deep
            analytics.
          </p>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="bg-white/[0.03] backdrop-blur-xl rounded-2xl p-6 border border-white/10 max-w-xs"
          >
            <div className="space-y-3">
              <div
                className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center",
                  branding.bgColor,
                )}
              >
                <Icon className={cn("w-5 h-5", branding.iconColor)} />
              </div>
              <h3 className="text-lg font-bold tracking-tight">
                {branding.title}
              </h3>
              <p className="text-white/40 text-xs leading-relaxed">
                {branding.description}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="relative z-10 flex items-center gap-6 text-white/40 text-[9px] font-black tracking-[0.2em] uppercase">
        <span>Orixa Talent Management</span>
        <div className="w-1 h-1 rounded-full bg-white/20" />
        <span>v2.4</span>
      </div>
    </div>
  );
}
