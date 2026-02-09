import { JobTimeline } from '@/types';
import { Timer } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { TimelineBase } from '../../timeline/timeline-base';

interface JobTimelineSectionProps {
  timeline: JobTimeline[];
  role: 'ADMIN' | 'TALENT' | 'CLIENT';
}

export function JobTimelineSection({ timeline, role }: JobTimelineSectionProps) {
  const doneCount = timeline.filter(t => t.status === 'DONE').length;
  const progress = Math.round((doneCount / (timeline.length || 1)) * 100);

  return (
    <section className="border-t border-slate-100 dark:border-white/5 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
         <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-slate-900 dark:bg-white flex items-center justify-center text-white dark:text-black shadow-xl">
                <Timer className="w-6 h-6" />
              </div>
              <h2 className="text-3xl md:text-4xl font-black tracking-tight text-slate-900 dark:text-white uppercase italic">Project Timeline</h2>
            </div>
            <p className="text-slate-500 font-medium max-w-xl">Lacak koordinasi dan jadwal eksekusi konten Anda secara detail.</p>
         </div>
         
         <div className="bg-slate-100 dark:bg-white/5 p-2 rounded-2xl flex items-center gap-4">
            <div className="px-4">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block">Progress</span>
              <span className="text-lg font-black text-slate-900 dark:text-white">
                {progress}%
              </span>
            </div>
            <div className="h-10 w-px bg-slate-200 dark:bg-white/10" />
            <Badge className="h-10 px-6 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-black font-black uppercase text-[11px] tracking-widest border-none">
               {doneCount} / {timeline.length} Task Done
            </Badge>
         </div>
      </div>

      <div className="bg-white dark:bg-white/5 rounded-2xl border border-slate-200 dark:border-white/10 p-6 md:p-12 shadow-2xl shadow-slate-200/50 dark:shadow-none">
         <TimelineBase 
           items={timeline} 
           role={role} 
           onUpdateStatus={(id, status) => console.log('Update Status:', id, status)}
         />
      </div>
    </section>
  );
}
