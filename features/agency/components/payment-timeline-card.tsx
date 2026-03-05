import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export function PaymentTimelineCard() {
  return (
    <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
      <CardHeader>
        <CardTitle>Timeline Pembayaran</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex gap-4 relative">
              {i !== 3 && <div className="absolute left-4 top-10 bottom-[-1.5rem] w-[2px] bg-slate-800" />}
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center z-10 shrink-0",
                i === 1 ? "bg-emerald-500/20 text-emerald-400" : "bg-slate-800 text-slate-500"
              )}>
                {i === 1 ? <CheckCircle className="w-5 h-5" /> : i}
              </div>
              <div className="pb-8">
                <p className="font-medium">{i === 1 ? 'DP Terbayar' : i === 2 ? 'Pelunasan (Akan Datang)' : 'Payout Talent'}</p>
                <p className="text-sm text-slate-500">{i === 1 ? '12 Jan 2026' : 'Estimasi 20 Jan 2026'}</p>
              </div>
            </div>
          ))}
        </div>
        <Button variant="outline" className="w-full mt-4 bg-white/5 border-white/10 hover:bg-white/10">
          Lihat Semua Invoice
        </Button>
      </CardContent>
    </Card>
  );
}
