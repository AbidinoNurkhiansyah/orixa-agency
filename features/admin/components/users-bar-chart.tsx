'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useQuery } from '@tanstack/react-query';
import { adminService } from '@/services/admin-service';
import { Loader2 } from 'lucide-react';
import { CustomChartTooltip } from './custom-chart-tooltip';

export function UsersBarChart() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['users-monthly-stats'],
    queryFn: adminService.getUsersMonthlyStats,
    refetchInterval: 60000, // Refresh every minute
  });

  if (isLoading) {
    return (
      <Card className="bg-white/5 border-white/10 shadow-md backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-lg font-bold ">Users Growth</CardTitle>
        </CardHeader>
        <CardContent className="h-80 flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-slate-500" />
        </CardContent>
      </Card>
    );
  }

  if (error) {
    console.error('❌ [UsersBarChart] Error:', error);
    return (
      <Card className="bg-white/5 border-white/10 shadow-md backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-lg font-bold">Users Growth</CardTitle>
        </CardHeader>
        <CardContent className="h-80 flex items-center justify-center">
          <p className="text-rose-400 text-sm">Failed to load chart data</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-white/5 border-white/10 shadow-md backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-lg font-bold">Users Growth</CardTitle>
        <p className="text-xs text-slate-400">Monthly active users</p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
            <XAxis 
              dataKey="month" 
              stroke="#94a3b8" 
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              stroke="#94a3b8" 
              style={{ fontSize: '12px' }}
            />
            <Tooltip content={<CustomChartTooltip />} cursor={false} />
            <Legend 
              wrapperStyle={{ fontSize: '12px' }}
              iconType="rect"
            />
            <Bar 
              dataKey="clientActive" 
              fill="#60a5fa" 
              name="Client Active"
              radius={[8, 8, 0, 0]}
            />
            <Bar 
              dataKey="talentActive" 
              fill="#34d399" 
              name="Talent Active"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
