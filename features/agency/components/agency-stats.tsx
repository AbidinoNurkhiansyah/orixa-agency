import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, Clock, CheckCircle, CreditCard, Loader2, TrendingUp, TrendingDown, Activity } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { jobService } from '@/services/job-service';

export function AgencyStats() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['agency-stats'],
    queryFn: () => jobService.getStats(),
  });

  const statsList = [
    { 
      title: 'Active Jobs', 
      value: data?.activeJobs?.value ?? 0, 
      trend: data?.activeJobs?.trend ?? 0,
      icon: Briefcase, 
      color: 'text-purple-400', 
      bg: 'bg-purple-400/10' 
    },
    { 
      title: 'Draft', 
      value: data?.draftJobs?.value ?? 0, 
      trend: data?.draftJobs?.trend ?? 0,
      icon: Clock, 
      color: 'text-blue-400', 
      bg: 'bg-blue-400/10' 
    },
    { 
      title: 'Completed', 
      value: data?.completedJobs?.value ?? 0, 
      trend: data?.completedJobs?.trend ?? 0,
      icon: CheckCircle, 
      color: 'text-emerald-400', 
      bg: 'bg-emerald-400/10' 
    },
    { 
      title: 'Pending Payment', 
      value: data?.pendingPayment?.value 
        ? new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(data.pendingPayment.value)
        : 'Rp 0', 
      trend: data?.pendingPayment?.trend ?? 0,
      icon: CreditCard, 
      color: 'text-amber-400', 
      bg: 'bg-amber-400/10' 
    },
  ];

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="animate-pulse bg-white/5 border-white/10 h-32 flex items-center justify-center">
            <Loader2 className="w-6 h-6 animate-spin text-slate-500" />
          </Card>
        ))}
      </div>
    );
  }

  if (error) {
    console.error('❌ [AgencyStats] Error:', error);
    return (
      <Card className="p-6 bg-rose-500/10 border-rose-500/20 text-rose-400">
        <p className="font-semibold">Gagal memuat statistik kampanye.</p>
        <p className="text-sm opacity-80">Pesan: {(error as Error).message}</p>
      </Card>
    );
  }

  console.log('📦 [AgencyStats] Data:', data);

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {statsList.map((stat) => (
        <Card key={stat.title} className="gap-1 bg-white/5 border-white/10 shadow-md backdrop-blur-sm hover:bg-white/10 transition-all group">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-400">{stat.title}</CardTitle>
            <div className={`p-2 rounded-lg ${stat.bg}`}>
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-xl lg:text-2xl font-bold truncate">
              {stat.value}
            </div>
            <div className="mt-2 flex items-center gap-1.5">
              {stat.trend > 0 ? (
                <>
                  <div className="flex items-center justify-center w-4 h-4 rounded-full bg-emerald-500/20">
                    <TrendingUp className="w-2.5 h-2.5 text-emerald-400" />
                  </div>
                  <p className="text-[10px] font-bold text-emerald-400 gap-1 flex items-center">
                    +{stat.trend}% <span className="text-slate-500 font-normal">than last month</span>
                  </p>
                </>
              ) : stat.trend < 0 ? (
                <>
                  <div className="flex items-center justify-center w-4 h-4 rounded-full bg-rose-500/20">
                    <TrendingDown className="w-2.5 h-2.5 text-rose-400" />
                  </div>
                  <p className="text-[10px] font-bold text-rose-400 gap-1 flex items-center">
                    {stat.trend}% <span className="text-slate-500 font-normal">than last month</span>
                  </p>
                </>
              ) : (
                <>
                  <div className="flex items-center justify-center w-4 h-4 rounded-full bg-slate-500/20">
                    <Activity className="w-2.5 h-2.5 text-slate-400" />
                  </div>
                  <p className="text-[10px] font-bold text-slate-400 gap-1 flex items-center">
                    No change <span className="text-slate-500 font-normal">this month</span>
                  </p>
                </>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
