'use client';

import { Job, JobTimeline } from '@/types';
import { TimelineBase } from './timeline/timeline-base';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Briefcase, 
  User, 
  MapPin, 
  Calendar,
  Wallet,
  ArrowRightLeft
} from 'lucide-react';

interface JobDetailViewProps {
  job: Job;
  timeline: JobTimeline[];
  role: 'ADMIN' | 'TALENT' | 'CLIENT';
}

export function JobDetailView({ job, timeline, role }: JobDetailViewProps) {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Job Header Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 bg-primary/5 border-primary/10 overflow-hidden relative">
           <div className="absolute top-0 right-0 p-8 opacity-10">
              <Briefcase className="w-32 h-32 text-primary" />
           </div>
           <CardHeader className="relative z-10">
              <div className="flex items-center gap-3 mb-2">
                 <Badge className="bg-primary text-white font-bold">{job.status}</Badge>
                 <span className="text-xs font-mono text-muted-foreground">ID: JOB-{job.job_id}</span>
              </div>
              <CardTitle className="text-3xl md:text-4xl font-black">{job.title}</CardTitle>
              <CardDescription className="text-base text-muted-foreground/80 max-w-2xl mt-4 leading-relaxed">
                {job.description}
              </CardDescription>
           </CardHeader>
           <CardContent className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-primary/5">
              <InfoItem icon={Calendar} label="Start Date" value={job.start_date || 'TBA'} />
              <InfoItem icon={Calendar} label="End Date" value={job.end_date || 'TBA'} />
              <InfoItem icon={Wallet} label="Total Budget" value={`Rp ${job.total_amount.toLocaleString()}`} />
              <InfoItem icon={ArrowRightLeft} label="DP Paid" value={`Rp ${job.dp_amount.toLocaleString()}`} />
           </CardContent>
        </Card>

        <Card className="bg-secondary/10 border-primary/10">
           <CardHeader>
              <CardTitle className="text-lg font-bold">Party Involved</CardTitle>
           </CardHeader>
           <CardContent className="space-y-4">
              <UserItem role="Client" name="PT Digital Nusantara" id={job.client_id} />
              <UserItem role="Talent" name="Ahmad Syarif" id={99} />
              <UserItem role="Admin" name="Orixa Management" id={job.admin_id} />
           </CardContent>
        </Card>
      </div>

      {/* Timeline Section */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
           <div className="space-y-1">
              <h2 className="text-2xl font-black tracking-tight">Campaign Timeline</h2>
              <p className="text-sm text-muted-foreground">Lacak dan kelola progres eksekusi kampanye secara real-time.</p>
           </div>
           <Badge variant="outline" className="h-8 px-4 rounded-full border-primary/20 text-primary">
              {timeline.filter(t => t.status === 'DONE').length} / {timeline.length} Task Selesai
           </Badge>
        </div>

        <div className="bg-background/20 rounded-[40px] border border-primary/5 p-4 md:p-10 shadow-inner">
           <TimelineBase 
             items={timeline} 
             role={role} 
             onUpdateStatus={(id, status) => console.log('Update Status:', id, status)}
           />
        </div>
      </section>
    </div>
  );
}

function InfoItem({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="space-y-1">
       <div className="flex items-center gap-2 text-xs text-muted-foreground font-bold uppercase tracking-widest">
          <Icon className="w-3.5 h-3.5 text-primary opacity-60" /> {label}
       </div>
       <div className="font-bold text-sm text-foreground">{value}</div>
    </div>
  );
}

function UserItem({ role, name, id }: { role: string; name: string; id: number }) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-2xl bg-background/50 border border-primary/5 hover:border-primary/20 transition-all">
       <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
          {name.charAt(0)}
       </div>
       <div className="flex-1 min-w-0">
          <p className="text-xs font-bold text-primary/60 uppercase tracking-tighter">{role}</p>
          <p className="text-sm font-bold text-foreground truncate">{name}</p>
       </div>
    </div>
  );
}
