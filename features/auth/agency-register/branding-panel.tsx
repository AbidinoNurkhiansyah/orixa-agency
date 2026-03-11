"use client";

import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";
import logoImg from "@/assets/images/orixa-logo.png";
import { BRANDING_STEPS } from "./constants";

interface BrandingPanelProps {
  step: number;
}

export function BrandingPanel({ step }: BrandingPanelProps) {
  const branding = BRANDING_STEPS[step as keyof typeof BRANDING_STEPS];
  const Icon = branding.icon;

  return (
    <div className="hidden lg:flex flex-col justify-between p-10 bg-[#1E1B4B] text-white relative overflow-hidden h-full">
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
            Scale Your
            <br />
            <span className="text-primary">Business.</span>
          </h1>
          <p className="text-white/60 text-base font-medium max-w-xs leading-relaxed">
            Join the elite circle of brands leveraging our AI-powered creator
            marketplace.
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
        <span>Orixa Digital Agency</span>
        <div className="w-1 h-1 rounded-full bg-white/20" />
        <span>v2.4</span>
      </div>
    </div>
  );
}
