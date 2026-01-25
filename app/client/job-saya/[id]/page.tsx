'use client';

import { useParams, useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { jobService } from '@/services/job-service';
import { 
  ChevronLeft, 
  Calendar, 
  FileText, 
  Users, 
  Clock,
  CheckCircle2,
  AlertCircle,
  Briefcase,
  ArrowRight,
  Info,
  Loader2,
  CreditCard,
  type LucideIcon
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { id as idLocale } from 'date-fns/locale';

const statusWorkflow = [
  { status: 'DRAFT', label: 'Draft', description: 'Menunggu Review Admin' },
  { status: 'CONTRACT_SIGNED', label: 'Kontrak', description: 'Kontrak Disetujui' },
  { status: 'DP_RECEIVED', label: 'DP Terbayar', description: 'System Memulai Project' },
  { status: 'ACTIVE', label: 'Aktif', description: 'Talent Sedang Bekerja' },
  { status: 'COMPLETED', label: 'Selesai', description: 'Review & Serah Terima' },
];

export default function JobDetailPage() {
  const params = useParams();
  const rawId = params?.id;
  const router = useRouter();
  const jobId = typeof rawId === 'string' ? Number(rawId) : 0;

  const { data: job, isLoading, error } = useQuery({
    queryKey: ['client-job', rawId],
    queryFn: () => jobService.getById(jobId),
    enabled: !!rawId,
  });

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
        <p className="text-slate-500 font-bold animate-pulse text-sm uppercase tracking-widest">Memuat Detail Project...</p>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center px-4">
        <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
        <h2 className="text-2xl font-black text-slate-900 dark:text-white">Oops! Project Tidak Ditemukan</h2>
        <p className="text-slate-500 mt-2 mb-6">Mungkin data telah dihapus atau URL tidak valid.</p>
        <Button onClick={() => router.push('/client/job-saya')} variant="outline" className="rounded-xl font-bold">
           Kembali ke Daftar Project
        </Button>
      </div>
    );
  }

  const currentStatusIndex = statusWorkflow.findIndex(s => s.status === job.status);
  const activeIndex = currentStatusIndex === -1 ? (job.status === 'RUNNING' ? 3 : (job.status === 'PAID' ? 4 : 0)) : currentStatusIndex;

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <Button 
          variant="ghost" 
          onClick={() => router.back()}
          className="hover:bg-transparent -ml-4 group font-bold text-slate-500 hover:text-primary transition-colors"
        >
          <ChevronLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" /> Kembali
        </Button>
        <div className="flex gap-3">
           <Button variant="outline" className="rounded-xl font-bold border-slate-200 dark:border-white/10 h-10">
              Butuh Bantuan?
           </Button>
        </div>
      </div>

      {/* Header Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          <div>
             <div className="flex items-center gap-3 mb-4">
                <Badge className="bg-primary/10 text-primary border-primary/20 font-black text-[10px] tracking-widest uppercase px-3 py-1 rounded-full">
                   Project ID: #{job.job_id}
                </Badge>
                <div className="w-1 h-1 rounded-full bg-slate-300" />
                <span className="text-slate-500 text-xs font-bold">Dibuat pada {format(new Date(job.created_at), 'dd MMMM yyyy', { locale: idLocale })}</span>
             </div>
             <h1 className="text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tighter mb-4 leading-tight">
                {job.title}
             </h1>
             <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                {job.description}
             </p>
          </div>

          {/* Workflow Status Visualizer */}
          <div className="relative pt-8 pb-12">
             <div className="absolute top-[68px] left-0 right-0 h-[2px] bg-slate-100 dark:bg-white/5" />
             <div 
               className="absolute top-[68px] left-0 h-[2px] bg-primary transition-all duration-1000" 
               style={{ width: `${(activeIndex / (statusWorkflow.length - 1)) * 100}%` }}
             />
             
             <div className="flex justify-between relative">
                {statusWorkflow.map((item, index) => {
                  const isCompleted = index < activeIndex;
                  const isActive = index === activeIndex;
                  const isUpcoming = index > activeIndex;

                  return (
                    <div key={item.status} className="flex flex-col items-center gap-3 text-center w-1/5">
                       <div className={`w-10 h-10 rounded-full flex items-center justify-center relative z-10 transition-all duration-500 shadow-lg ${
                         isCompleted ? 'bg-primary text-white scale-110' : 
                         isActive ? 'bg-white dark:bg-slate-900 border-4 border-primary text-primary scale-125' : 
                         'bg-slate-100 dark:bg-white/5 text-slate-400 grayscale'
                       }`}>
                          {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <span className="text-xs font-black">{index + 1}</span>}
                       </div>
                       <div className="space-y-1">
                          <p className={`text-[11px] font-black uppercase tracking-tighter ${isActive ? 'text-primary' : (isCompleted ? 'text-slate-900 dark:text-white' : 'text-slate-400')}`}>
                             {item.label}
                          </p>
                          <p className="hidden md:block text-[9px] font-medium text-slate-500 leading-tight">
                             {item.description}
                          </p>
                       </div>
                    </div>
                  )
                })}
             </div>
          </div>

          {/* Timeline Section */}
          <Card className="rounded-[40px] border-none bg-slate-50 dark:bg-white/5 p-8">
             <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                   <Clock className="w-6 h-6 text-primary" /> Timeline Project
                </h3>
             </div>
             
             {(job.timelines && job.timelines.length > 0) ? (
               <div className="space-y-6">
                 {job.timelines.map((step: any, idx: number) => (
                   <div key={idx} className="flex gap-4 group">
                      <div className="flex flex-col items-center">
                         <div className={`w-3 h-3 rounded-full mt-1.5 ${step.status === 'DONE' ? 'bg-emerald-500 shadow-lg shadow-emerald-500/30' : 'bg-slate-300'}`} />
                         {idx !== (job.timelines?.length ?? 0) - 1 && <div className="w-[2px] flex-1 bg-slate-200 dark:bg-white/5 my-1" />}
                      </div>
                      <div className="flex-1 pb-6">
                         <div className="flex justify-between items-start">
                            <div>
                               <h4 className="font-black text-slate-900 dark:text-white text-base leading-tight group-hover:text-primary transition-colors">{step.title}</h4>
                               <p className="text-xs text-slate-500 font-medium mt-1">{step.description}</p>
                            </div>
                            <Badge className={`${step.status === 'DONE' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-slate-500/10 text-slate-500'} border-none font-black text-[9px] uppercase`}>
                               {step.status}
                            </Badge>
                         </div>
                      </div>
                   </div>
                 ))}
               </div>
             ) : (
               <div className="flex flex-col items-center justify-center py-10 text-center space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-white dark:bg-white/5 flex items-center justify-center text-slate-400">
                    <Info className="w-6 h-6" />
                  </div>
                  <p className="text-slate-500 font-medium max-w-xs">Timeline akan muncul setelah Admin memverifikasi project Anda.</p>
               </div>
             )}
          </Card>
        </div>

        {/* Info Column */}
        <div className="lg:col-span-4 space-y-6">
           {/* Summary Card */}
           <Card className="rounded-[40px] p-8 space-y-6 border-primary/10 shadow-xl shadow-primary/5 bg-white dark:bg-[#0B0E14]">
              <div className="space-y-2 pb-6 border-b border-slate-100 dark:border-white/5">
                 <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest block">Total Budget</span>
                 <p className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter">
                    Rp {job.total_amount.toLocaleString()}
                 </p>
                 <div className="flex items-center gap-2 mt-2">
                    <Badge className="bg-blue-600 text-white border-none font-bold text-[10px]">
                       DP Terbayar: Rp {job.dp_amount.toLocaleString()}
                    </Badge>
                 </div>
              </div>

              <div className="space-y-4">
                 <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-white/5 flex items-center justify-center text-slate-500">
                       <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                        <span className="text-[10px] font-black uppercase text-slate-400 block mb-0.5">Timeline</span>
                        <p className="text-sm font-bold text-slate-900 dark:text-white italic">
                           {job.start_date ? format(new Date(job.start_date), 'dd MMM') : '-'} — {job.end_date ? format(new Date(job.end_date), 'dd MMM yyyy') : '-'}
                        </p>
                    </div>
                 </div>

                 <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-white/5 flex items-center justify-center text-slate-500">
                       <Users className="w-5 h-5" />
                    </div>
                    <div>
                        <span className="text-[10px] font-black uppercase text-slate-400 block mb-0.5">Admin Penanggung Jawab</span>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">
                           {job.admin_id === 1 ? 'Orixa Support Team' : `Admin #${job.admin_id}`}
                        </p>
                    </div>
                 </div>
              </div>

              <div className="pt-4">
                 {job.contract ? (
                   <Button className="w-full h-12 rounded-2xl bg-slate-900 dark:bg-white dark:text-slate-900 font-bold flex gap-2">
                      <FileText className="w-4 h-4" /> Lihat Kontrak Kerja
                   </Button>
                 ) : (
                   <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-center">
                      <p className="text-[10px] font-bold text-amber-600 dark:text-amber-400 leading-relaxed italic uppercase tracking-widest">
                         Kontrak Masih Diproses
                      </p>
                   </div>
                 )}
              </div>
           </Card>

           {/* Quick Actions */}
           <div className="space-y-3">
              <LinkCard 
                title="Diskusi via Chat" 
                subtitle="Tanya admin mengenai update ini"
                icon={Briefcase}
                href="/client/konsultasi"
              />
              <LinkCard 
                title="Invoice & Payments" 
                subtitle="Riwayat pembayaran & pelunasan"
                icon={CreditCard}
                href="/client/invoice-payment"
              />
           </div>
        </div>
      </div>
    </div>
  );
}

function LinkCard({ title, subtitle, icon: Icon, href }: { title: string; subtitle: string; icon: LucideIcon; href: string }) {
  const router = useRouter();
  
  return (
    <Card 
       onClick={() => router.push(href)}
       className="p-5 rounded-3xl border-primary/5 hover:border-primary/20 hover:bg-slate-50 dark:hover:bg-white/5 transition-all cursor-pointer group"
    >
       <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-2xl bg-white dark:bg-[#1A1D24] border border-slate-100 dark:border-white/5 flex items-center justify-center text-slate-400 group-hover:text-primary transition-colors">
             <Icon className="w-5 h-5" />
          </div>
          <div className="flex-1">
             <h4 className="text-sm font-black text-slate-900 dark:text-white leading-tight">{title}</h4>
             <p className="text-[11px] text-slate-500 font-medium">{subtitle}</p>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-primary group-hover:translate-x-1 transition-all" />
       </div>
    </Card>
  );
}
