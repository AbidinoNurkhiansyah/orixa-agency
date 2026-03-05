'use client';

import { motion } from "framer-motion";
import { TrendingUp, Users, CheckCircle2, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Badge, FeatureItem } from "./shared-components";

export function BrandsSection() {
  return (
    <section id="how-it-works" className="relative min-h-screen flex items-center justify-center bg-[#FDFDFF] dark:bg-transparent overflow-hidden py-16">
      <div id="agency" className="scroll-mt-20" />
      
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <motion.div 
          animate={{ x: [0, 30, 0], y: [0, 20, 0], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute -top-[5%] -left-[2%] w-[500px] h-[500px] bg-primary/10 dark:bg-primary/5 rounded-full blur-[120px]"
        />
        <motion.div 
          animate={{ x: [0, -30, 0], y: [0, -20, 0], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute -bottom-[5%] -right-[2%] w-[400px] h-[400px] bg-primary/10 dark:bg-primary/5 rounded-full blur-[100px]"
        />
      </div>

      <div className="max-w-[1920px] mx-auto px-6 md:px-[130px] w-full relative z-10">
        <div className="text-center mb-12 space-y-3">
           <Badge label="For Agencies" />
           <h2 className="text-2xl md:text-3xl font-black tracking-tighter text-foreground leading-[1.1]">
            Kelola Campaign <br /> 
            Dengan <span className="text-primary italic underline decoration-primary/20 underline-offset-8">Sistem Terintegrasi</span>
          </h2>
           <p className="text-foreground/70 max-w-2xl mx-auto font-medium text-sm md:text-base">Tumbuh lebih cepat dengan kolaborasi yang tepat dan data yang akurat.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="order-2 lg:order-1 relative"
          >
             <div className="relative bg-white/80 dark:bg-primary/5 backdrop-blur-2xl rounded-[48px] border border-primary/10 p-8 md:p-10 shadow-[0_40px_80px_-15px_rgba(141,75,235,0.1)] dark:shadow-[0_32px_64px_-16px_rgba(141,75,235,0.08)] overflow-hidden group">
                {/* Internal Glow for better blending */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/10 dark:from-primary/5 dark:to-primary/5 opacity-40 pointer-events-none" />
                
                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4 md:gap-6 relative z-10">
                   <div className="space-y-4 md:space-y-6">
                      <motion.div 
                        whileHover={{ y: -5, scale: 1.02 }}
                        className="bg-white dark:bg-white/5 p-6 md:p-7 rounded-[32px] shadow-sm hover:shadow-xl transition-all border border-primary/10 dark:border-primary/5 group/card"
                      >
                         <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-3 group-hover/card:bg-primary group-hover/card:text-white transition-colors duration-300">
                            <TrendingUp className="w-5 h-5" />
                         </div>
                         <h4 className="font-black text-xl md:text-2xl tracking-tighter text-foreground decoration-primary/30 group-hover/card:text-primary transition-colors">+85%</h4>
                         <p className="text-[9px] font-extrabold uppercase tracking-widest text-foreground/50">Campaign ROI</p>
                      </motion.div>
                      
                      <motion.div 
                        whileHover={{ y: -5, scale: 1.02 }}
                        className="bg-white dark:bg-white/5 p-6 md:p-7 rounded-[32px] shadow-sm hover:shadow-xl transition-all border border-primary/10 dark:border-primary/5 group/card"
                      >
                         <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-3 group-hover/card:bg-primary group-hover/card:text-white transition-colors duration-300">
                            <Users className="w-5 h-5" />
                         </div>
                         <h4 className="font-black text-xl md:text-2xl tracking-tighter text-foreground group-hover/card:text-primary transition-colors">1.2M</h4>
                         <p className="text-[9px] font-extrabold uppercase tracking-widest text-foreground/50">Total Reach</p>
                      </motion.div>
                   </div>
                   
                   <div className="space-y-4 md:space-y-6 pt-8 md:pt-12">
                      <motion.div 
                        whileHover={{ y: -5, scale: 1.02 }}
                        className="bg-white dark:bg-white/5 p-6 md:p-7 rounded-[32px] shadow-sm hover:shadow-xl transition-all border border-primary/10 dark:border-primary/5 group/card"
                      >
                         <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center mb-3 group-hover/card:bg-emerald-500 group-hover/card:text-white transition-colors duration-300">
                            <CheckCircle2 className="w-5 h-5" />
                         </div>
                         <h4 className="font-black text-xl md:text-2xl tracking-tighter text-emerald-500">100%</h4>
                         <p className="text-[9px] font-extrabold uppercase tracking-widest text-emerald-500/70">Secure Payout</p>
                      </motion.div>
                      
                      <motion.div 
                        whileHover={{ y: -5, scale: 1.05 }}
                        className="bg-primary p-6 md:p-7 rounded-[32px] text-white shadow-2xl shadow-primary/30 relative overflow-hidden group/card"
                      >
                         <Target className="w-8 h-8 mb-3 relative z-10" />
                         <h4 className="font-black text-xl md:text-2xl tracking-tighter relative z-10">Data</h4>
                         <p className="text-[9px] font-extrabold uppercase tracking-widest text-white/70 relative z-10">Driven Insights</p>
                         <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12 group-hover/card:scale-150 transition-transform duration-700" />
                      </motion.div>
                   </div>
                </div>
                
                {/* Fine Texture Pattern */}
                <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.04] pointer-events-none" 
                  style={{ backgroundImage: 'radial-gradient(var(--primary), transparent 0.6px)', backgroundSize: '20px 20px' }} 
                />
             </div>
          </motion.div>
          
          <div className="order-1 lg:order-2 space-y-8">
            <div className="space-y-4 md:space-y-6">
              <FeatureItem title="Verified Talents" desc="Talent pilihan yang telah melewati kurasi ketat untuk performa terbaik." />
              <FeatureItem title="Workflow Transparan" desc="Pantau setiap langkah kampanye mulai dari draft hingga laporan akhir." />
              <FeatureItem title="Payment Protection" desc="Sistem DP & Pelunasan yang aman dan divalidasi oleh platform kami." />
            </div>
            
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button variant="outline" className="h-14 px-10 rounded-full border-primary/20 text-primary hover:bg-primary/10 font-bold uppercase tracking-widest text-[10px] shadow-sm cursor-pointer" asChild>
                <Link href="/auth/agency">
                   Masuk ke Partner Portal
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
