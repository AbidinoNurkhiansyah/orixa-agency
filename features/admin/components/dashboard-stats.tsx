import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, Briefcase, FileText, CreditCard } from 'lucide-react';

export function DashboardStats() {
  const stats = [
    { title: 'Total Users', value: '1,284', icon: Users, color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { title: 'Job Berjalan', value: '45', icon: Briefcase, color: 'text-purple-400', bg: 'bg-purple-400/10' },
    { title: 'Kontrak Pending', value: '12', icon: FileText, color: 'text-amber-400', bg: 'bg-amber-400/10' },
    { title: 'Revenue (MTD)', value: 'Rp 450M', icon: CreditCard, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="bg-white/5 border-white/10 hover:border-slate-500/30 transition-all shadow-xl">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-400">{stat.title}</CardTitle>
            <stat.icon className={`w-4 h-4 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-slate-400 font-mono">LIVE TRACKING</span>
              {stat.title === 'Kontrak Pending' && (
                <Badge className="bg-amber-500 text-black h-4 px-1 text-[10px] animate-bounce">URGENT</Badge>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
