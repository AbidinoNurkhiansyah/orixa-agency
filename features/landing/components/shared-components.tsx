'use client';

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export function Badge({ label, color }: { label: string; color?: string }) {
  return (
    <div className={cn("inline-flex items-center px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border shadow-sm", color || "bg-primary/10 text-primary border-primary/20")}>
      {label}
    </div>
  );
}

export function FeatureItem({ title, desc }: { title: string; desc: string }) {
  return (
    <motion.div whileHover={{ x: 10 }} className="flex gap-6 group cursor-default">
      <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all shrink-0">
        <CheckCircle2 className="w-5 h-5" />
      </div>
      <div>
        <h4 className="font-black text-xl mb-1 tracking-tight group-hover:text-primary transition-colors text-foreground">{title}</h4>
        <p className="text-sm text-foreground/60 font-semibold leading-relaxed">{desc}</p>
      </div>
    </motion.div>
  );
}

export function FeatureCard({ icon: Icon, title, desc }: { icon: any; title: string; desc: string }) {
  return (
    <motion.div 
      whileHover={{ y: -10, scale: 1.02 }}
      className="p-8 rounded-2xl bg-white dark:bg-white/5 hover:border-primary/30 transition-all shadow-xl flex flex-col gap-4 group"
    >
      <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
        <Icon className="w-6 h-6 text-white" />
      </div>
      <h4 className="font-black text-lg uppercase tracking-tight text-foreground">{title}</h4>
      <p className="text-xs text-foreground/60 leading-relaxed font-medium">{desc}</p>
    </motion.div>
  );
}
