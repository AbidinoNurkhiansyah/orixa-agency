'use client';

import { PaymentStats } from '@/features/payments/components/payment-stats';
import { PaymentCard } from '@/features/payments/components/payment-card';
import { Payment } from '@/types';
import { 
  CreditCard,
  Search,
  Filter,
  ArrowRight
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

const mockPayments: (Payment & { jobTitle: string })[] = [
  {
    payment_id: 1,
    job_id: 442,
    jobTitle: "Video Ads TikTok Summer",
    type: 'DP',
    amount: 15000000,
    status: 'PAID',
    paid_at: '2026-06-01',
    created_at: '2026-06-01',
    updated_at: '2026-06-01'
  },
  {
    payment_id: 2,
    job_id: 442,
    jobTitle: "Video Ads TikTok Summer",
    type: 'FULL',
    amount: 30000000,
    status: 'PENDING',
    created_at: '2026-06-25',
    updated_at: '2026-06-25'
  },
  {
    payment_id: 3,
    job_id: 440,
    jobTitle: "Brand Global Rebranding",
    type: 'DP',
    amount: 25000000,
    status: 'PAID',
    paid_at: '2026-05-15',
    created_at: '2026-05-15',
    updated_at: '2026-05-15'
  }
];

export default function AgencyPaymentPage() {
  const [payments, setPayments] = useState(mockPayments);

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
           <h1 className="text-4xl font-black tracking-tight">Invoice & Payments</h1>
           <p className="text-muted-foreground font-medium">Monitoring budget, invoice, dan status pembayaran kampanye Anda.</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 text-white rounded-full h-14 px-8 font-black shadow-xl shadow-primary/20">
           Manual Repayment <ArrowRight className="ml-2 w-5 h-5" />
        </Button>
      </div>

      <PaymentStats 
        totalPending={30000000} 
        totalPaid={40000000} 
        totalVolume={70000000} 
        role="AGENCY" 
      />

      <section className="space-y-6">
         <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <h2 className="text-2xl font-black flex items-center gap-3">
               <CreditCard className="w-6 h-6 text-primary" /> Riwayat Transaksi
            </h2>
            <div className="flex items-center gap-3 w-full sm:w-auto">
               <div className="relative flex-1 sm:w-64">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Cari invoice..." className="pl-10 bg-background border-primary/5 rounded-xl h-10" />
               </div>
               <Button variant="outline" size="icon" className="rounded-xl border-primary/10">
                  <Filter className="w-4 h-4 text-primary" />
               </Button>
            </div>
         </div>

         <div className="space-y-4">
            {payments.map((p) => (
              <PaymentCard 
                key={p.payment_id} 
                payment={p} 
                role="AGENCY"
                jobTitle={p.jobTitle}
                onAction={(pay) => alert(`Redirecting to Payment Gateway for Rp ${pay.amount}`)}
              />
            ))}
         </div>
      </section>
    </div>
  );
}
