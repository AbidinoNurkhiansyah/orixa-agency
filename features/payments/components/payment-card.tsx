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
  role: 'ADMIN' | 'AGENCY' | 'TALENT';
  jobTitle?: string;
  onAction?: (payment: Payment) => void;
}

export function PaymentCard({ payment, role, jobTitle, onAction }: PaymentCardProps) {
  const isIncoming = payment.type !== 'PAYOUT';
  
  return (
    <Card className={cn(
      "bg-card border-border overflow-hidden rounded-xl shadow-sm hover:shadow-md transition-all duration-200 group",
      payment.status === 'PAID' ? "border-l-4 border-l-emerald-500" : "border-l-[4px] border-l-amber-500"
    )}>
      <CardContent className="p-0">
        <div className="flex flex-col sm:flex-row items-stretch">
          <div className="flex-1 p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5 md:gap-6">
            
            <div className="flex items-center gap-4">
              <div className={cn(
                "shrink-0 w-12 h-12 rounded-full flex items-center justify-center ring-1 ring-inset",
                isIncoming ? "bg-emerald-500/10 text-emerald-600 ring-emerald-500/20" : "bg-muted text-foreground ring-foreground/10"
              )}>
                {isIncoming ? <ArrowDownLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
              </div>
              
              <div className="space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <h3 className="font-semibold text-base text-foreground tracking-tight">
                    {payment.type === 'DP' ? 'Down Payment (DP)' : payment.type === 'FULL' ? 'Final Payment' : 'Talent Payout'}
                  </h3>
                  <Badge variant="outline" className={cn(
                    "text-[10px] font-semibold uppercase px-2 py-0 border",
                    payment.status === 'PAID' ? "bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-500/10 dark:border-emerald-500/20 whitespace-nowrap" : "bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-500/10 dark:border-amber-500/20 whitespace-nowrap"
                  )}>
                    {payment.status}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 opacity-70" /> {jobTitle || `Job ID: #${payment.job_id}`}
                </p>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium">
                   <Clock className="w-3 h-3 opacity-70" /> {format(new Date(payment.created_at), 'PPP')}
                </div>
              </div>
            </div>

            <div className="flex flex-col md:items-end justify-center gap-3 border-t md:border-t-0 border-border pt-4 md:pt-0">
               <div className="text-xl font-bold tracking-tight text-foreground">
                  Rp {payment.amount.toLocaleString()}
               </div>
               <div className="flex items-center gap-2">
                 {payment.status === 'PENDING' && role === 'AGENCY' && (
                   <Button onClick={() => onAction?.(payment)} className="rounded-lg h-9 px-5 text-xs font-semibold shadow-none">
                      Bayar Sekarang
                   </Button>
                 )}
                 {payment.status === 'PAID' && (
                   <Button variant="outline" className="rounded-lg h-9 px-4 text-xs font-semibold shadow-none">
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
