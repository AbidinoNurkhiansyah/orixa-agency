"use client";

import { motion } from "framer-motion";
import { Search, Sparkles, Building2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Badge, FeatureCard } from "./shared-components";

export function ClientsSection() {
  return (
    <section id="brand" className="relative min-h-screen flex items-center justify-center bg-[#FDFDFF] dark:bg-transparent overflow-hidden py-16">
      <div id="brand-anchor" className="scroll-mt-20" />
      
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <motion.div 
          animate={{ x: [0, -30, 0], y: [0, 20, 0], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute top-[10%] right-[10%] w-[450px] h-[450px] bg-primary/10 dark:bg-primary/5 rounded-full blur-[120px]"
        />
      </div>

      <div className="max-w-[1920px] mx-auto px-6 md:px-[130px] w-full relative z-10">
         <div className="text-center mb-12 space-y-3">
            <Badge label="For Brands" />
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-foreground leading-[1.1]">
              Temukan Agency Partner Terbaik <br /> 
              Untuk <span className="text-primary italic underline decoration-primary/20 underline-offset-8">Campaign Anda</span>
            </h2>
            <p className="text-foreground/70 max-w-2xl mx-auto font-medium text-sm md:text-base">
              Berikan manajemen campaign Anda pada profesional. Temukan dan berkolaborasi dengan Agensi terverifikasi yang siap menyukseskan *brand* Anda melalui manajemen *influencer* eksklusif.
            </p>
         </div>
         
         <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center mt-16">
            <div className="order-1 lg:order-1 space-y-6">
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
                  <FeatureCard icon={Search} title="Discover Agencies" desc="Temukan dan berkolaborasi dengan agensi manajemen kampanye berprestasi." />
                  <FeatureCard icon={Sparkles} title="Hands-free Campaigns" desc="Percayakan eksekusi strategi kepada ahlinya, fokus pada metrik yang dicapai." />
                  <FeatureCard icon={Building2} title="Verified Partners" desc="Agensi yang terdaftar telah melewati kurasi ketat demi kualitas terbaik." />
                  <FeatureCard icon={ExternalLink} title="Scalable ROI" desc="Pantau ringkasan performa seluruh kampanye dari Orixa Brand Portal." />
               </div>
               
               <motion.div 
                 whileHover={{ scale: 1.02 }} 
                 whileTap={{ scale: 0.98 }}
                 className="flex justify-start pt-2"
               >
                  <Button asChild variant="outline" className="h-14 px-10 w-full sm:w-auto rounded-full border-primary/20 text-primary hover:bg-primary/10 font-bold uppercase tracking-widest text-[10px] shadow-sm">
                    <Link href="/auth/client/register" className="w-full sm:w-auto">
                        Mulai Registrasi Brand
                    </Link>
                  </Button>
               </motion.div>
            </div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="order-2 lg:order-2 relative"
            >
              <div className="relative bg-white/80 dark:bg-white/5 backdrop-blur-2xl rounded-[48px] border border-primary/10 p-8 shadow-[0_40px_80px_-15px_rgba(141,75,235,0.1)] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tl from-primary/10 via-transparent to-primary/10 opacity-30 pointer-events-none" />
                
                <h3 className="text-2xl font-black text-foreground mb-4 relative z-10">Brand Portal</h3>
                <p className="text-xs text-foreground/60 mb-8 relative z-10">Monitor the performance of your ongoing campaigns and collaborate efficiently.</p>
                
                <div className="space-y-4 relative z-10">
                   {/* Dummy Campaign Rows */}
                   {[
                     { name: "Summer Launch 2026", status: "Active", progress: 75 },
                     { name: "Brand Ambassador Init", status: "Review", progress: 40 },
                     { name: "Q3 Promo Highlight", status: "Completed", progress: 100 }
                   ].map((item, i) => (
                     <div key={i} className="flex items-center justify-between bg-primary/5 rounded-2xl p-4 border border-primary/10">
                        <div>
                           <p className="text-sm font-bold text-foreground">{item.name}</p>
                           <p className="text-[10px] text-foreground/50 uppercase tracking-wider">{item.status}</p>
                        </div>
                        <div className="text-right flex flex-col items-end">
                           <p className="text-sm font-black text-primary">{item.progress}%</p>
                           <div className="w-16 h-1 bg-primary/20 rounded-full mt-1 overflow-hidden">
                             <div className="h-full bg-primary" style={{ width: `${item.progress}%` }} />
                           </div>
                        </div>
                     </div>
                   ))}
                </div>
              </div>
            </motion.div>
         </div>
      </div>
    </section>
  );
}
