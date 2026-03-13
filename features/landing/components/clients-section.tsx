"use client";

import { motion } from "framer-motion";
import { BarChart3, Globe2, ShieldCheck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Badge, FeatureItem } from "./shared-components";

export function ClientsSection() {
  return (
    <section
      id="brand"
      className="relative h-screen flex items-center justify-center overflow-hidden bg-white dark:bg-transparent pt-14 scroll-mt-20 px-6 md:px-[130px]"
    >
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <motion.div
          animate={{ x: [0, 50, 0], y: [0, 30, 0], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 18, repeat: Infinity }}
          className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-primary/5 dark:bg-primary/5 rounded-full blur-[120px]"
        />
      </div>

      <div className="max-w-[1920px] mx-auto w-full relative z-10 flex flex-col justify-center gap-4 md:gap-6">
        <div className="text-center space-y-1.5">
          <Badge label="Brand Innovation" />
          <h2 className="text-xl md:text-2xl lg:text-3xl font-black tracking-tighter text-foreground leading-[1.1] max-w-2xl mx-auto">
            Scale Your{" "}
            <span className="text-primary italic">Brand Identity</span>
            <br />
            with Data-Driven Growth
          </h2>
          <p className="text-foreground/70 max-w-xl mx-auto font-medium text-[10px] md:text-xs px-4">
            Command your market presence with a professional portal built to
            monitor performance and accelerate business ROI.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-14 items-center">
          <div className="order-1 space-y-6">
            <div className="space-y-4 md:space-y-5">
              <FeatureItem
                title="Performance First"
                desc="Real-time tracking of every dollar spent and engagement gained."
              />
              <FeatureItem
                title="Rapid Scaling"
                desc="Launch multi-channel campaigns in hours with automated tools."
              />
              <FeatureItem
                title="Global Footprint"
                desc="Manage your brand's reputation across international markets."
              />
            </div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="pt-2"
            >
              <Button
                asChild
                className="h-11 px-7 rounded-xl bg-primary text-white hover:bg-primary/90 font-bold uppercase tracking-widest text-[9px] shadow-lg shadow-primary/20 cursor-pointer"
              >
                <Link href="/auth/client/register">Register Your Brand</Link>
              </Button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative hidden lg:block"
          >
            <div className="relative bg-white/40 dark:bg-white/[0.02] backdrop-blur-2xl rounded-[32px] border border-primary/10 p-6 shadow-2xl overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5 opacity-40 pointer-events-none" />

              <div className="flex items-center justify-between mb-5 relative z-10">
                <div>
                  <h3 className="text-base font-black text-foreground tracking-tight">
                    Analytics Suite
                  </h3>
                  <p className="text-[8px] text-muted-foreground font-bold uppercase tracking-widest">
                    Performance Insight
                  </p>
                </div>
                <div className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[8px] font-black">
                  LIVE
                </div>
              </div>

              <div className="space-y-3 relative z-10">
                {[
                  { label: "Total Engagement", value: "2.4M", trend: "+12%" },
                  { label: "Market Share", value: "18.5%", trend: "+5.2%" },
                ].map((stat, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between bg-white/60 dark:bg-white/5 rounded-xl p-3 border border-primary/5"
                  >
                    <p className="text-[10px] font-bold text-foreground/70">
                      {stat.label}
                    </p>
                    <div className="text-right">
                      <p className="text-xs font-black text-foreground">
                        {stat.value}
                      </p>
                      <p className="text-[8px] font-black text-emerald-500">
                        {stat.trend}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-primary/5 relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-1 h-1 bg-primary rounded-full animate-pulse" />
                  <p className="text-[8px] font-black uppercase tracking-widest text-muted-foreground/60">
                    Campaign ROI Trend
                  </p>
                </div>
                <div className="w-full h-10 bg-primary/5 rounded-lg overflow-hidden flex items-end gap-1 px-1 py-0.5">
                  {[30, 50, 45, 70, 60, 90, 85, 95].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${h}%` }}
                      transition={{ delay: i * 0.1, duration: 0.5 }}
                      className="flex-1 bg-primary/40 rounded-sm"
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
