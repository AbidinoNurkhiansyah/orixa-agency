import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, Briefcase, FileText, CreditCard, FileEdit, Building2, UserCheck } from 'lucide-react';

import { useQuery } from '@tanstack/react-query';
import { adminService } from '@/services/admin-service';

export function DashboardStats() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['admin-stats'],
    queryFn: adminService.getDashboardStats,
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  const stats = [
    { title: 'Job Running', value: data?.jobRunning ?? 0, icon: Briefcase, color: 'text-purple-400', bg: 'bg-purple-400/10' },
    { title: 'Job Draft', value: data?.jobDraft ?? 0, icon: FileEdit, color: 'text-slate-400', bg: 'bg-slate-400/10' },
    { title: 'Client Active', value: data?.clientActive ?? 0, icon: Building2, color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { title: 'Talent Active', value: data?.talentActive ?? 0, icon: UserCheck, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
  ];

  if (error) {
    return (
      <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400">
        Error loading stats: {error instanceof Error ? error.message : 'Unknown error'}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="bg-white/5 border-white/10 hover:border-slate-500/30 transition-all shadow-xl group">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-400 group-hover:text-slate-400 dark:group-hover:text-white transition-colors">{stat.title}</CardTitle>
            <div className={`p-2 rounded-xl ${stat.bg} group-hover:scale-110 transition-transform`}>
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            {isLoading ? (
               <div className="h-8 w-16 bg-white/5 rounded animate-pulse" />
            ) : (
               <div className="text-3xl font-black dark:text-slate-400 tracking-tight">{stat.value.toLocaleString()}</div>
            )}
            <div className="flex items-center gap-2 mt-2">
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-slate-500 font-mono group-hover:text-slate-300 transition-colors">LIVE DATA</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
