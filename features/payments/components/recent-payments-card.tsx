import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, ArrowUpRight, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export function RecentPaymentsCard() {
  const transactions = [
    { type: 'Incoming', user: 'Tech Corp', amount: '+Rp 50.000.000', note: 'DP Project #JOB-443' },
    { type: 'Payout', user: 'Creative Studio', amount: '-Rp 12.000.000', note: 'Final Payout #JOB-412' },
    { type: 'Incoming', user: 'Glambot', amount: '+Rp 25.000.000', note: 'Pelunasan #JOB-424' },
  ];

  return (
    <Card className="bg-white/5 border-white/10">
      <CardHeader className="bg-white/5 p-4 border-b border-white/10">
        <CardTitle className="text-base">Recent Payments & Alerts</CardTitle>
      </CardHeader>
      <CardContent className="p-4 space-y-4">
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex gap-4 items-start">
          <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-amber-500">Pelunasan Tertunda</p>
            <p className="text-xs text-slate-400 mt-1">Project #JOB-421 telah melewati tenggat waktu pelunasan 2 hari.</p>
            <Button size="sm" variant="link" className="text-amber-500 h-auto p-0 mt-2 text-xs">Hubungi Client</Button>
          </div>
        </div>
        
        <div className="space-y-3">
          {transactions.map((tx, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-all">
              <div className="flex items-center gap-3">
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center",
                  tx.type === 'Incoming' ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"
                )}>
                  {tx.type === 'Incoming' ? <ArrowUpRight className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                </div>
                <div>
                  <p className="text-sm font-medium">{tx.user}</p>
                  <p className="text-[10px] text-slate-500">{tx.note}</p>
                </div>
              </div>
              <div className={cn(
                "text-sm font-bold",
                tx.type === 'Incoming' ? "text-emerald-400" : "text-red-400"
              )}>
                {tx.amount}
              </div>
            </div>
          ))}
        </div>
        <Button className="w-full bg-slate-700 hover:bg-slate-600">Reconcile All Payments</Button>
      </CardContent>
    </Card>
  );
}
