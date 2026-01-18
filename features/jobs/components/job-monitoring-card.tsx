import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils'; // Keep assuming utils is there, or I might need to check import path. Usually @/lib/utils.

export function JobMonitoringCard() {
  const jobs = [
    { id: 'JOB-442', title: 'Video Ads TikTok', status: 'ACTIVE', progress: 40, priority: 'HIGH' },
    { id: 'JOB-441', title: 'Brand Visit Bali', status: 'RUNNING', progress: 85, priority: 'MEDIUM' },
    { id: 'JOB-440', title: 'Product Review', status: 'DRAFT', progress: 10, priority: 'LOW' },
    { id: 'JOB-439', title: 'Short Movie Production', status: 'ACTIVE', progress: 65, priority: 'HIGH' },
  ];

  return (
    <Card className="bg-white/5 border-white/10 overflow-hidden">
      <CardHeader className="bg-white/5 p-4 border-b border-white/10 flex flex-row items-center justify-between">
        <CardTitle className="text-base">Monitoring Workflow Job</CardTitle>
        <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white">View All</Button>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-white/5">
          {jobs.map((job) => (
            <div key={job.id} className="p-4 hover:bg-white/5 transition-colors cursor-pointer group">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-slate-500">{job.id}</span>
                <Badge className={cn(
                  "text-[10px] px-1.5 h-4",
                  job.priority === 'HIGH' ? "bg-red-500/20 text-red-400" : 
                  job.priority === 'MEDIUM' ? "bg-amber-500/20 text-amber-400" : 
                  "bg-blue-500/20 text-blue-400"
                )}>
                  {job.priority} PRIORITY
                </Badge>
              </div>
              <h4 className="font-medium mb-3 group-hover:text-purple-400 transition-colors">{job.title}</h4>
              <div className="flex items-center gap-4">
                <div className="flex-1 bg-slate-800 rounded-full h-1">
                  <div className="bg-purple-500 h-full rounded-full" style={{ width: `${job.progress}%` }} />
                </div>
                <span className="text-[10px] text-slate-500 w-8">{job.progress}%</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
