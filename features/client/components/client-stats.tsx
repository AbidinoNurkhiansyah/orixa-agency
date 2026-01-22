import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, Clock, CheckCircle, CreditCard, TrendingUp } from 'lucide-react';

export function ClientStats() {
  const stats = [
    { title: 'Active Jobs', value: '12', icon: Briefcase, color: 'text-purple-400', bg: 'bg-purple-400/10' },
    { title: 'Draft', value: '5', icon: Clock, color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { title: 'Completed', value: '48', icon: CheckCircle, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
    { title: 'Pending Payment', value: 'Rp 4.5M', icon: CreditCard, color: 'text-amber-400', bg: 'bg-amber-400/10' },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="gap-1 bg-white/5 border-white/10 shadow-md backdrop-blur-sm hover:bg-white/5 transition-all cursor-pointer group">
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
              <span className="text-emerald-400 font-medium">+12%</span> from last month
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
