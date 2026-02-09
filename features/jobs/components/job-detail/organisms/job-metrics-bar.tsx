import { MetricCard } from '../molecules/metric-card';
import { Calendar, Wallet, Timer, ArrowRightLeft } from 'lucide-react';
import { Job } from '@/types';
import { format, parseISO, isValid } from 'date-fns';
import { id as idLocale } from 'date-fns/locale';

interface JobMetricsBarProps {
  job: Job;
}

export function JobMetricsBar({ job }: JobMetricsBarProps) {
  const formatDate = (dateStr?: string) => {
    if (!dateStr) return 'TBA';
    const date = parseISO(dateStr);
    return isValid(date) ? format(date, 'dd MMM yyyy', { locale: idLocale }) : 'TBA';
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-2">
       <MetricCard 
         icon={Wallet} 
         label="Total Budget" 
         value={`Rp ${job.total_amount.toLocaleString('id-ID')}`} 
         subValue="Contract Value" 
         color="text-emerald-500" 
       />
       <MetricCard 
         icon={Calendar} 
         label="Target Start" 
         value={formatDate(job.campaign_start_date)} 
         subValue="Campaign Kickoff" 
         color="text-primary" 
       />
       <MetricCard 
         icon={Timer} 
         label="Final Deadline" 
         value={formatDate(job.campaign_end_date)} 
         subValue="Content Approval" 
         color="text-rose-500" 
       />
       <MetricCard 
         icon={ArrowRightLeft} 
         label="Registration" 
         value={formatDate(job.registration_end_date)} 
         subValue="Influencer Intake" 
         color="text-amber-500" 
       />
    </div>
  );
}
