'use client';

import { Payment } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  CreditCard, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Clock, 
  CheckCircle2,
  FileText,
  Download
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

interface PaymentCardProps {
  payment: Payment;
  role: 'ADMIN' | 'CLIENT' | 'TALENT';
  jobTitle?: string;
  onAction?: (payment: Payment) => void;
}

export function PaymentCard({ payment, role, jobTitle, onAction }: PaymentCardProps) {
  const isIncoming = payment.type !== 'PAYOUT';
  
  return (
    <Card className="bg-background/40 backdrop-blur-xl border-primary/10 overflow-hidden rounded-[24px] hover:border-primary/30 transition-all group">
      <CardContent className="p-0">
        <div className="flex flex-col sm:flex-row items-stretch">
          {/* Status Indicator Bar */}
          <div className={cn(
            "w-full sm:w-2 h-2 sm:h-auto shrink-0",
            payment.status === 'PAID' ? "bg-emerald-500" : "bg-amber-500"
          )} />
          
          <div className="flex-1 p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className={cn(
                "w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg",
                isIncoming ? "bg-emerald-500/10 text-emerald-500 shadow-emerald-500/10" : "bg-primary/10 text-primary shadow-primary/10"
              )}>
                {isIncoming ? <ArrowDownLeft className="w-7 h-7" /> : <ArrowUpRight className="w-7 h-7" />}
              </div>
              
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <h3 className="font-black text-lg tracking-tight">
                    {payment.type === 'DP' ? 'Down Payment (DP)' : payment.type === 'FULL' ? 'Final Payment' : 'Talent Payout'}
                  </h3>
                  <Badge className={cn(
                    "text-[10px] font-bold uppercase",
                    payment.status === 'PAID' ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" : "bg-amber-500/10 text-amber-500 border-amber-500/20"
                  )}>
                    {payment.status}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground font-medium flex items-center gap-2">
                  <FileText className="w-3.5 h-3.5 opacity-50" /> {jobTitle || `Job ID: #${payment.job_id}`}
                </p>
                <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">
                   <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {format(new Date(payment.created_at), 'PPP')}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col md:items-end justify-center gap-2 border-t md:border-t-0 border-primary/5 pt-4 md:pt-0">
               <div className="text-2xl font-black tracking-tighter text-foreground">
                  Rp {payment.amount.toLocaleString()}
               </div>
               <div className="flex items-center gap-2">
                 {payment.status === 'PENDING' && role === 'CLIENT' && (
                   <Button onClick={() => onAction?.(payment)} className="bg-primary hover:bg-primary/90 text-white rounded-full h-9 px-6 text-xs font-bold shadow-lg shadow-primary/20">
                      Bayar Sekarang
                   </Button>
                 )}
                 {payment.status === 'PAID' && (
                   <Button variant="ghost" size="sm" className="rounded-full h-9 px-4 text-xs font-bold text-muted-foreground hover:bg-primary/10 hover:text-primary">
                      <Download className="w-3.5 h-3.5 mr-2" /> Invoice
                   </Button>
                 )}
               </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
