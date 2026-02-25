"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh)] flex items-center justify-center overflow-hidden bg-secondary dark:bg-primary/5 pt-20 scroll-mt-20"
    >
      {/* Floating abstract bits */}
      <motion.div
        animate={{ rotate: 360, y: [0, 25, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        className="absolute top-[10%] left-[5%] w-16 h-16 bg-primary/10 rounded-3xl rotate-12 blur-[2px]"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], rotate: -45, y: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[15%] right-[10%] w-20 h-20 bg-primary/15 rounded-full blur-xl"
      />
      <motion.div
        animate={{ x: [0, 40, 0], y: [0, 30, 0], rotate: 180 }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[20%] left-[8%] w-12 h-12 bg-primary/10 rounded-xl rotate-45 blur-sm"
      />
      <motion.div
        animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[40%] right-[5%] w-8 h-8 bg-primary/20 rounded-full blur-md"
      />
      <motion.div
        animate={{ y: [0, -40, 0], x: [0, 20, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[60%] left-[12%] w-14 h-14 bg-primary/5 rounded-full blur-lg"
      />
      <motion.div
        animate={{ rotate: -360, scale: [1, 0.9, 1] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[10%] right-[20%] w-24 h-24 bg-primary/5 rounded-[40px] blur-xl"
      />
      <motion.div
        animate={{ x: [-20, 20, -20] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[25%] left-[25%] w-4 h-4 bg-primary/30 rounded-full blur-[1px]"
      />
      <motion.div
        animate={{ opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[35%] right-[30%] w-6 h-6 bg-primary/25 rounded-lg rotate-12 blur-sm"
      />
      <motion.div
        animate={{ y: [0, 50, 0], rotate: 45 }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[5%] right-[35%] w-10 h-10 bg-primary/10 rounded-full blur-md"
      />

      {/* Background Glows */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--primary)_0%,_transparent_70%)] opacity-30 -z-10" />

      <div className="max-w-[1920px] mx-auto px-6 md:px-[130px] text-center relative z-10 py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-[9px] font-black uppercase tracking-widest text-primary mb-6 shadow-xl"
        >
          <Sparkles className="w-3.5 h-3.5 text-primary" />{" "}
          <span className="text-primary">
            Next Gen Digital Campaign Management
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-2xl md:text-5xl font-black tracking-tight mb-8 leading-[1] max-w-4xl mx-auto text-foreground"
        >
          Naikkan Penjualan{" "}
          <span className="text-primary italic">Bisnismu</span>
          <br />
          Lewat Content{" "}
          <span className="text-primary bg-clip-text bg-gradient-to-r from-primary via-primary/80 to-secondary-foreground text-transparent md:text-transparent">
            Marketing
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-base md:text-xl text-foreground/70 max-w-2xl mx-auto mb-10 leading-relaxed font-semibold"
        >
          Jangkau lebih banyak pelanggan dan kembangkan bisnismu bersama
          influencer yang tepat. Cocok untuk UMKM yang ingin naik level tanpa
          ribet.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-white h-16 px-10 rounded-2xl text-lg font-black shadow-2xl shadow-primary/40 group relative overflow-hidden"
            asChild
          >
            <Link href="/auth/client">
              <span className="relative z-10 flex items-center gap-3">
                Mulai Sekarang{" "}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-500" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </Link>
          </Button>
          <div className="flex items-center gap-4 bg-background/60 dark:bg-white/5 backdrop-blur-xl border border-primary/5 p-3 rounded-[24px] shadow-2xl shadow-primary/5">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full border-2 border-background bg-slate-200 overflow-hidden"
                >
                  <img
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${
                      i + 20
                    }`}
                    alt="user"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
            <div className="text-left">
              <p className="text-xs font-black text-foreground">5,000+</p>
              <p className="text-[9px] font-black uppercase tracking-widest text-foreground/40">
                Trusted Talents
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
