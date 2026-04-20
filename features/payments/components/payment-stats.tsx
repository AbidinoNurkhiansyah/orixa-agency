'use client';

import { Card, CardContent } from '@/components/ui/card';
import { 
  TrendingUp, 
  TrendingDown, 
  Clock, 
  CheckCircle2,
  Wallet
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface PaymentStatsProps {
  totalPending: number;
  totalPaid: number;
  totalVolume: number;
  role: 'ADMIN' | 'AGENCY' | 'TALENT';
}

export function PaymentStats({ totalPending, totalPaid, totalVolume, role }: PaymentStatsProps) {
  const stats = [
    {
      title: role === 'ADMIN' ? 'Total Volume' : role === 'AGENCY' ? 'Total Investasi' : 'Total Pendapatan',
      value: `Rp ${totalVolume.toLocaleString()}`,
      icon: Wallet,
      color: 'text-primary',
      bg: 'bg-primary/10'
    },
    {
      title: 'Sudah Terbayar',
      value: `Rp ${totalPaid.toLocaleString()}`,
      icon: CheckCircle2,
      color: 'text-emerald-500',
      bg: 'bg-emerald-500/10'
    },
    {
      title: 'Menunggu (Pending)',
      value: `Rp ${totalPending.toLocaleString()}`,
      icon: Clock,
      color: 'text-amber-500',
      bg: 'bg-amber-500/10'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {stats.map((stat) => (
        <Card key={stat.title} className="bg-card border-border overflow-hidden rounded-2xl shadow-sm hover:shadow-md transition-all duration-200">
          <CardContent className="p-6 flex flex-col justify-between h-full">
            <div className="flex items-center justify-between mb-6">
               <div className={cn("p-3 rounded-full", stat.bg, "ring-1 ring-inset ring-foreground/5")}>
                  <stat.icon className={cn("w-5 h-5", stat.color)} />
               </div>
               <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground/60">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Sync
               </div>
            </div>
            <div className="space-y-1.5">
               <h3 className="text-2xl font-bold tracking-tight text-foreground">{stat.value}</h3>
               <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
