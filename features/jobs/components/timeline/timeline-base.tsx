'use client';

import { JobTimeline } from '@/types';
import { cn } from '@/lib/utils';
import { 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Calendar,
  MoreVertical,
  User,
  Settings2
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';

interface TimelineBaseProps {
  items: JobTimeline[];
  role: 'ADMIN' | 'TALENT' | 'CLIENT';
  onUpdateStatus?: (taskId: number, newStatus: JobTimeline['status']) => void;
  onEdit?: (task: JobTimeline) => void;
}

export function TimelineBase({ items, role, onUpdateStatus, onEdit }: TimelineBaseProps) {
  if (!items || items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 border-2 border-dashed border-primary/10 rounded-[32px] bg-secondary/5">
        <Clock className="w-12 h-12 text-primary/20 mb-4" />
        <p className="text-muted-foreground font-medium text-center">
          Belum ada timeline yang diatur untuk job ini.
        </p>
        {role === 'ADMIN' && (
          <Button variant="outline" className="mt-4 rounded-full border-primary/20 text-primary">
            Mulai Buat Timeline
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:h-full before:w-0.5 before:-translate-x-px before:bg-gradient-to-b before:from-primary/50 before:via-primary/20 before:to-transparent">
      {items.map((item, index) => (
        <div key={item.job_timeline_id} className="relative flex items-start group">
          {/* Status Icon Indicator */}
          <div className={cn(
            "absolute left-0 flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-background transition-all duration-500 z-10",
            item.status === 'DONE' ? "bg-emerald-500 scale-110 shadow-lg shadow-emerald-500/30" : 
            item.status === 'REVISION' ? "bg-amber-500 shadow-lg shadow-amber-500/30" : 
            "bg-secondary border-primary/20 group-hover:border-primary/50"
          )}>
            {item.status === 'DONE' ? (
              <CheckCircle2 className="h-5 w-5 text-white" />
            ) : item.status === 'REVISION' ? (
              <AlertCircle className="h-5 w-5 text-white" />
            ) : (
              <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            )}
          </div>

          {/* Task Card */}
          <div className="ml-16 w-full animate-in fade-in slide-in-from-left-4 duration-500" style={{ transitionDelay: `${index * 100}ms` }}>
            <div className={cn(
              "p-6 rounded-[24px] border border-primary/5 shadow-xl transition-all duration-300 hover:border-primary/20",
              item.status === 'DONE' ? "bg-emerald-500/5 dark:bg-emerald-500/10" : "bg-background/60 backdrop-blur-xl"
            )}>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-black text-lg tracking-tight">{item.title}</h3>
                    <Badge className={cn(
                      "text-[10px] font-bold uppercase tracking-widest",
                      item.assigned_role === 'ADMIN' ? "bg-purple-600/10 text-purple-500 border-purple-500/20" : "bg-blue-600/10 text-blue-500 border-blue-500/20"
                    )}>
                      {item.assigned_role} TASK
                    </Badge>
                    {item.status === 'REVISION' && (
                      <Badge className="bg-red-500/10 text-red-500 border-red-500/20 text-[10px]">REVISI</Badge>
                    )}
                  </div>
                  <p className="text-muted-foreground text-sm line-clamp-2 md:line-clamp-none leading-relaxed">
                    {item.description}
                  </p>
                </div>
                
                {role !== 'CLIENT' && (
                  <div className="flex items-center gap-2">
                    {role === 'ADMIN' && (
                      <Button variant="ghost" size="icon" onClick={() => onEdit?.(item)} className="rounded-full hover:bg-primary/10 hover:text-primary">
                        <Settings2 className="w-4 h-4" />
                      </Button>
                    )}
                    {item.status !== 'DONE' && (
                      <Button 
                        size="sm" 
                        onClick={() => onUpdateStatus?.(item.job_timeline_id, 'DONE')}
                        className="rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs px-4"
                      >
                         Tandai Selesai
                      </Button>
                    )}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-primary/5">
                <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium">
                  <Calendar className="w-4 h-4 text-primary/40" />
                  {item.due_date ? format(new Date(item.due_date), 'PPP') : 'No Deadline'}
                </div>
                {item.assigned_user_id && (
                  <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium">
                    <User className="w-4 h-4 text-primary/40" />
                    ID: {item.assigned_user_id}
                  </div>
                )}
                <div className="flex-1" />
                <div className="flex items-center gap-1.5">
                   <span className="text-[10px] font-black uppercase text-muted-foreground/50 tracking-widest">Progress</span>
                   <div className="w-24 h-1.5 bg-secondary rounded-full overflow-hidden">
                      <div className={cn(
                        "h-full transition-all duration-1000",
                        item.status === 'DONE' ? "w-full bg-emerald-500" : 
                        item.status === 'REVISION' ? "w-1/2 bg-amber-500" : 
                        "w-1/4 bg-primary"
                      )} />
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
