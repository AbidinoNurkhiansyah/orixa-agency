'use client';

import { motion } from "framer-motion";
import { Zap, Shield, Lock, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Badge, FeatureCard } from "./shared-components";
import Image from "next/image";
import ilustration1 from "@/assets/svgs/ilustration-1.svg";
import ilustration2 from "@/assets/svgs/ilustration-2.svg";
import ilustration3 from "@/assets/svgs/ilustration-3.svg";

export function TalentsSection() {
  return (
    <section id="talent" className="relative py-32 lg:py-24 lg:min-h-screen flex items-center justify-center bg-secondary dark:bg-transparent overflow-hidden">
      <div id="talent-anchor" className="scroll-mt-24" />
      
      {/* Background Decorative Glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-[20%] right-[-5%] w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px]"
        />
        <motion.div 
          animate={{ x: [0, -30, 0], y: [0, 20, 0] }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute bottom-[10%] left-[-5%] w-[350px] h-[350px] bg-primary/5 rounded-full blur-[80px]"
        />
      </div>

      <div className="max-w-[1920px] mx-auto px-6 md:px-[130px] w-full relative z-10">
         <div className="text-center mb-12 md:mb-16 space-y-3">
            <Badge label="For Talents" />
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-foreground leading-[1.1]">
              Scale Your <span className="text-primary italic underline decoration-primary/20 underline-offset-8">Creative Career</span><br />
              With Professional Systems
            </h2>
            <p className="text-foreground/60 max-w-2xl mx-auto font-medium text-sm md:text-base px-4">
              Fokus pada konten Anda, biarkan Orixa mengurus kontrak dan manajemen kampanye Anda.
            </p>
         </div>
         
         <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8 md:space-y-10 order-2 lg:order-1"
            >
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
                  <FeatureCard icon={Zap} title="Instant Jobs" desc="Dapatkan tawaran langsung dari Agency Partner dan Brand ternama secara eksklusif." />
                  <FeatureCard icon={Shield} title="Legal Protection" desc="Kontrak digital yang melindungi hak-hak Anda sepenuhnya." />
                  <FeatureCard icon={Lock} title="Guaranteed Payout" desc="Sistem pembayaran aman yang divalidasi oleh platform kami." />
                  <FeatureCard icon={LayoutDashboard} title="Self Management" desc="Pantau performa dan kampanye Anda dalam satu dashboard." />
               </div>
               
               <motion.div 
                 whileHover={{ scale: 1.02 }} 
                 whileTap={{ scale: 0.98 }}
                 className="flex justify-center lg:justify-start pt-2"
               >
                  <Button asChild className="h-14 px-10 w-full sm:w-auto rounded-full bg-primary hover:bg-primary/90 text-white shadow-2xl shadow-primary/30 font-bold uppercase tracking-widest text-[10px]">
                    <Link href="/auth/talent" className="w-full sm:w-auto">
                        Join As Talent Sekarang
                    </Link>
                  </Button>
               </motion.div>
            </motion.div>

            <div className="relative order-1 lg:order-2">
               <motion.div 
                 initial={{ opacity: 0, scale: 0.9 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                 viewport={{ once: true }}
                 className="relative"
               >
                  {/* Outer Glow */}
                  <div className="absolute inset-0 bg-primary/10 blur-[80px] rounded-full scale-75 dark:opacity-40" />
                  
                  {/* Stacked Images with 3D Effect - No Container */}
                  <div className="relative w-full max-w-[320px] md:max-w-[400px] h-[400px] md:h-[500px] mx-auto">
                     {/* Image 3 - Back Left */}
                     <motion.div
                       initial={{ opacity: 0, y: 30, rotate: -12 }}
                       whileInView={{ opacity: 1, y: 0, rotate: -10 }}
                       whileHover={{ rotate: -12, scale: 1.03, y: -8 }}
                       transition={{ duration: 0.6, delay: 0.2 }}
                       className="absolute top-24 -left-8 w-[70%] h-[70%] rounded-[28px] overflow-hidden shadow-2xl border-4 border-white dark:border-white/10"
                     >
                       <Image 
                         src={ilustration3}
                         alt="Creator Illustration 3" 
                         fill
                         className="object-cover"
                       />
                     </motion.div>

                     {/* Image 2 - Back Right */}
                     <motion.div
                       initial={{ opacity: 0, y: 30, rotate: 8 }}
                       whileInView={{ opacity: 1, y: 0, rotate: 7 }}
                       whileHover={{ rotate: 9, scale: 1.03, y: -8 }}
                       transition={{ duration: 0.6, delay: 0.1 }}
                       className="absolute top-12 -right-8 w-[70%] h-[70%] rounded-[28px] overflow-hidden shadow-2xl border-4 border-white dark:border-white/10"
                     >
                       <Image 
                         src={ilustration2}
                         alt="Creator Illustration 2" 
                         fill
                         className="object-cover"
                       />
                     </motion.div>

                     {/* Image 1 - Front Center */}
                     <motion.div
                       initial={{ opacity: 0, y: 30 }}
                       whileInView={{ opacity: 1, y: 0 }}
                       whileHover={{ scale: 1.06, y: -12 }}
                       transition={{ duration: 0.6 }}
                       className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[80%] rounded-[28px] overflow-hidden shadow-2xl border-4 border-white dark:border-white/10 z-10"
                     >
                       <Image 
                         src={ilustration1}
                         alt="Creator Illustration 1" 
                         fill
                         className="object-cover"
                       />
                     </motion.div>
                  </div>
               </motion.div>
            </div>
         </div>
      </div>
    </section>
  );
}
