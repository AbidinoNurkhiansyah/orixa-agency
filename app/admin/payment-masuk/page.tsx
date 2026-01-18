'use client';

import { PaymentStats } from '@/features/payments/components/payment-stats';
import { PaymentCard } from '@/features/payments/components/payment-card';
import { Payment } from '@/types';
import { 
  Download,
  Search,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';

const mockIncoming: (Payment & { clientName: string })[] = [
  {
    payment_id: 1,
    job_id: 442,
    clientName: "PT Digital Nusantara",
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
    clientName: "PT Digital Nusantara",
    type: 'FULL',
    amount: 30000000,
    status: 'PENDING',
    created_at: '2026-06-25',
    updated_at: '2026-06-25'
  }
];

export default function AdminIncomingPaymentPage() {
  const [payments, setPayments] = useState(mockIncoming);

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
           <h1 className="text-4xl font-black tracking-tight">Incoming Payments</h1>
           <p className="text-muted-foreground font-medium">Monitoring dana masuk dari Client untuk operasional kampanye.</p>
        </div>
        <div className="flex items-center gap-2">
           <Badge className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20 px-4 py-2">
              <CheckCircle className="w-4 h-4 mr-2" /> All Systems Synced
           </Badge>
        </div>
      </div>

      <PaymentStats 
        totalPending={500000000} 
        totalPaid={1200000000} 
        totalVolume={1700000000} 
        role="ADMIN" 
      />

      <section className="space-y-6">
         <div className="bg-background/40 backdrop-blur-xl border border-primary/10 rounded-[40px] p-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-8">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                     <Download className="w-6 h-6" />
                  </div>
                  <div>
                     <h2 className="text-2xl font-black">Monitoring Dana Masuk</h2>
                     <p className="text-sm text-muted-foreground">Log transaksi dari seluruh client Orixa Agency.</p>
                  </div>
               </div>
               <div className="relative w-full sm:w-80">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Cari client atau ID Job..." className="pl-10 bg-background/50 border-primary/5 rounded-xl h-11" />
               </div>
            </div>

            <div className="space-y-4">
               {payments.map((p) => (
                 <div key={p.payment_id} className="relative group">
                    <PaymentCard 
                      payment={p} 
                      role="ADMIN"
                      jobTitle={p.clientName}
                    />
                    {p.status === 'PENDING' && (
                       <div className="absolute top-4 right-4 animate-pulse">
                          <AlertCircle className="w-5 h-5 text-amber-500" />
                       </div>
                    )}
                 </div>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
}
