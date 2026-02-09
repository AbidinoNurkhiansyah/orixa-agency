'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useQuery } from '@tanstack/react-query';
import { adminService } from '@/services/admin-service';
import { Loader2 } from 'lucide-react';
import { CustomChartTooltip } from './custom-chart-tooltip';

export function JobsLineChart() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['jobs-monthly-stats'],
    queryFn: adminService.getJobsMonthlyStats,
    refetchInterval: 60000, // Refresh every minute
  });

  if (isLoading) {
    return (
      <Card className="bg-white/5 border-white/10 shadow-md backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-lg font-bold">Jobs Performance</CardTitle>
        </CardHeader>
        <CardContent className="h-80 flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-slate-500" />
        </CardContent>
      </Card>
    );
  }

  if (error) {
    console.error('❌ [JobsLineChart] Error:', error);
    return (
      <Card className="bg-white/5 border-white/10 shadow-md backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-lg font-bold">Jobs Performance</CardTitle>
        </CardHeader>
        <CardContent className="h-80 flex items-center justify-center">
          <p className="text-rose-400 text-sm">Failed to load chart data</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-white/5 border-white/10 shadow-md backdrop-blur-sm hover:bg-white/10 transition-all">
      <CardHeader>
        <CardTitle className="text-lg font-bold">Jobs Performance</CardTitle>
        <p className="text-xs text-slate-400">Monthly job statistics</p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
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
            <Tooltip content={<CustomChartTooltip />} />
            <Legend 
              wrapperStyle={{ fontSize: '12px' }}
              iconType="line"
            />
            <Line 
              type="monotone" 
              dataKey="jobRunning" 
              stroke="#c084fc" 
              strokeWidth={2}
              name="Job Running"
              dot={{ fill: '#c084fc', r: 4 }}
              activeDot={{ r: 6 }}
            />
            <Line 
              type="monotone" 
              dataKey="jobComplete" 
              stroke="#34d399" 
              strokeWidth={2}
              name="Job Complete"
              dot={{ fill: '#34d399', r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
