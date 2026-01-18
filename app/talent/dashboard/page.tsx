'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Sparkles, 
  Clock, 
  CheckCircle, 
  Wallet,
  TrendingUp,
  ArrowRight,
  Zap
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

export default function TalentDashboard() {
  const stats = [
    { title: 'Job Aktif', value: '4', icon: Zap, color: 'text-amber-400', bg: 'bg-amber-400/10' },
    { title: 'Menunggu', value: '2', icon: Clock, color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { title: 'Job Selesai', value: '156', icon: CheckCircle, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
    { title: 'Total Pendapatan', value: 'Rp 28.4M', icon: Wallet, color: 'text-purple-400', bg: 'bg-purple-400/10' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Talent Console</h1>
          <p className="text-slate-400 mt-1">Halo Creative Studio, ada 2 tawaran job baru untukmu!</p>
        </div>
        <div className="flex items-center gap-3">
          <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg shadow-blue-500/20">
            Cari Job Baru <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="bg-white/5 border-white/10 backdrop-blur-sm group hover:border-blue-500/30 transition-all">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-400">{stat.title}</CardTitle>
              <div className={`p-2 rounded-lg ${stat.bg} group-hover:scale-110 transition-transform`}>
                <stat.icon className={`w-4 h-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3 text-emerald-400" />
                <span className="text-emerald-400 font-medium">+8%</span> bulan ini
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 bg-white/5 border-white/10 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Eksekusi Job</CardTitle>
            <Badge variant="outline" className="bg-blue-500/10 text-blue-400 border-blue-500/20">4 Active Projects</Badge>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { title: 'Video Review Gadget', client: 'Tech Corp', progress: 75, deadline: 'Besok' },
                { title: 'Photo Session Fashion', client: 'Glambot', progress: 30, deadline: '3 Hari lagi' },
                { title: 'UGC Content App', client: 'QuickPay', progress: 100, deadline: 'Selesai' },
              ].map((job, i) => (
                <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-white group-hover:text-blue-400 transition-colors">{job.title}</h3>
                      <p className="text-sm text-slate-500">{job.client}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-slate-300">{job.deadline}</p>
                      <p className="text-xs text-slate-500">Deadline</p>
                    </div>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-indigo-500 h-full rounded-full transition-all duration-1000" 
                      style={{ width: `${job.progress}%` }} 
                    />
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="text-xs text-slate-500">{job.progress}% Selesai</span>
                    <Button variant="ghost" size="sm" className="h-7 text-xs text-blue-400 hover:text-blue-300 hover:bg-blue-400/10 px-2">
                      Update Progres
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Riwayat Payout</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {[
                { amount: 'Rp 2.500.000', date: '15 Jan 2026', status: 'PAID' },
                { amount: 'Rp 1.200.000', date: '10 Jan 2026', status: 'PAID' },
                { amount: 'Rp 4.000.000', date: '05 Jan 2026', status: 'PAID' },
              ].map((payout, i) => (
                <div key={i} className="flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                      <Wallet className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{payout.amount}</p>
                      <p className="text-xs text-slate-500">{payout.date}</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="bg-emerald-500/10 text-emerald-400 border-none">
                    {payout.status}
                  </Badge>
                </div>
              ))}
              <Separator className="bg-white/5" />
              <div className="p-4 rounded-xl bg-gradient-to-br from-purple-600/20 to-blue-600/20 border border-white/10 text-center">
                <p className="text-xs text-purple-300 mb-1">Saldo Tertunda</p>
                <p className="text-xl font-bold">Rp 8.750.000</p>
                <p className="text-[10px] text-slate-400 mt-2">Akan cair setelah job selesai & divalidasi</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
