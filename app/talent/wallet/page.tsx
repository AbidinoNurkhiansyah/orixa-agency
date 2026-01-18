'use client';

import { PaymentStats } from '@/features/payments/components/payment-stats';
import { PaymentCard } from '@/features/payments/components/payment-card';
import { Payment } from '@/types';
import { 
  Wallet,
  ArrowUpRight,
  TrendingUp,
  History
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';

const mockPayouts: (Payment & { jobTitle: string })[] = [
  {
    payment_id: 10,
    job_id: 442,
    jobTitle: "Video Ads TikTok Summer",
    type: 'PAYOUT',
    amount: 12000000,
    status: 'PAID',
    paid_at: '2026-06-15',
    created_at: '2026-06-14',
    updated_at: '2026-06-15'
  },
  {
    payment_id: 11,
    job_id: 440,
    jobTitle: "Product Review Campaign",
    type: 'PAYOUT',
    amount: 5000000,
    status: 'PENDING',
    created_at: '2026-07-01',
    updated_at: '2026-07-01'
  }
];

export default function TalentWalletPage() {
  const [payments, setPayments] = useState(mockPayouts);

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
           <h1 className="text-4xl font-black tracking-tight">Talent Wallet</h1>
           <p className="text-muted-foreground font-medium">Kelola pendapatan dan riwayat penarikan dana Anda.</p>
        </div>
        <Button className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-full h-14 px-8 font-black shadow-xl shadow-emerald-500/20">
           Tarik Dana (Payout) <ArrowUpRight className="ml-2 w-5 h-5" />
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         <Card className="lg:col-span-1 bg-primary text-white rounded-[40px] p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
               <Wallet className="w-32 h-32" />
            </div>
            <div className="relative z-10 space-y-8">
               <div className="space-y-1">
                  <p className="text-xs font-black uppercase tracking-widest text-white/60">Saldo Saat Ini</p>
                  <h2 className="text-5xl font-black tracking-tighter">Rp 17.500.000</h2>
               </div>
               <div className="flex items-center gap-3">
                  <Badge className="bg-white/20 text-white border-transparent py-1.5 px-3">
                     <TrendingUp className="w-3.5 h-3.5 mr-2" /> +12% MoM
                  </Badge>
                  <p className="text-xs text-white/60 font-medium">Sinkron dengan Kas Orixa</p>
               </div>
            </div>
         </Card>

         <div className="lg:col-span-2">
            <PaymentStats 
              totalPending={5000000} 
              totalPaid={12000000} 
              totalVolume={17500000} 
              role="TALENT" 
            />
         </div>
      </div>

      <section className="space-y-6">
         <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black flex items-center gap-3">
               <History className="w-6 h-6 text-primary" /> Riwayat Pendapatan
            </h2>
            <Button variant="link" className="text-primary font-bold">Lihat Semua Laporan</Button>
         </div>

         <div className="space-y-4">
            {payments.map((p) => (
              <PaymentCard 
                key={p.payment_id} 
                payment={p} 
                role="TALENT"
                jobTitle={p.jobTitle}
              />
            ))}
         </div>
      </section>
    </div>
  );
}

function Card({ children, className }: { children: React.ReactNode, className?: string }) {
  return <div className={className}>{children}</div>;
}
