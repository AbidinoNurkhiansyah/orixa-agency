'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Briefcase, 
  Clock, 
  CheckCircle, 
  CreditCard,
  TrendingUp,
  ArrowUpRight,
  Plus
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export default function ClientDashboard() {
  const stats = [
    { title: 'Job Aktif', value: '12', icon: Briefcase, color: 'text-purple-400', bg: 'bg-purple-400/10' },
    { title: 'Menunggu', value: '5', icon: Clock, color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { title: 'Selesai', value: '48', icon: CheckCircle, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
    { title: 'Pending Payment', value: 'Rp 4.5M', icon: CreditCard, color: 'text-amber-400', bg: 'bg-amber-400/10' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
          <p className="text-slate-400 mt-1">Selamat datang kembali, Tech Corp. Berikut adalah ringkasan kampanye Anda.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="bg-white/5 border-white/10 hover:bg-white/10">
            Export Report
          </Button>
          <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 shadow-lg shadow-purple-500/20">
            <Plus className="w-4 h-4 mr-2" /> Ajukan Kerjasama
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="bg-white/5 border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all cursor-pointer group">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-400">{stat.title}</CardTitle>
              <div className={`p-2 rounded-lg ${stat.bg}`}>
                <stat.icon className={`w-4 h-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3 text-emerald-400" />
                <span className="text-emerald-400 font-medium">+12%</span> dari bulan lalu
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 bg-white/5 border-white/10 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Job Aktif Terkini</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center text-xl shadow-lg">
                      {i === 1 ? '🎬' : i === 2 ? '📸' : '📱'}
                    </div>
                    <div>
                      <h3 className="font-semibold">Kampanye Video Produk #{1024 + i}</h3>
                      <p className="text-sm text-slate-500">Talent: Creative Studio X</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Badge variant="outline" className="bg-purple-500/10 text-purple-400 border-purple-500/20">
                      RUNNING
                    </Badge>
                    <div className="text-xs text-slate-500">Update 2 jam yang lalu</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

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
      </div>
    </div>
  );
}
