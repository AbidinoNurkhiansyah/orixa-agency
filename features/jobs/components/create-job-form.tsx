'use client';

import { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Loader2, Send } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea'; // Import atom component for multiline input
import { jobService } from '@/services/job-service';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

const jobSchema = z.object({
  title: z.string().min(5, 'Judul minimal 5 karakter'),
  description: z.string().min(20, 'Deskripsi minimal 20 karakter agar jelas'),
  total_amount: z.coerce.number(),
  start_date: z.string().optional(),
  end_date: z.string().optional(),
});

type JobFormValues = z.infer<typeof jobSchema>;

interface CreateJobFormProps {
  onSuccess?: () => void;
}

export function CreateJobForm({ onSuccess }: CreateJobFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [tempValues, setTempValues] = useState<JobFormValues | null>(null);

  const form = useForm<JobFormValues>({
    resolver: zodResolver(jobSchema) as any,
    defaultValues: {
      title: '',
      description: '',
      total_amount: 0,
      start_date: '',
      end_date: '',
    },
  });

  const onSubmit: SubmitHandler<JobFormValues> = (values) => {
    setTempValues(values);
    setIsOpen(true);
  };

  const confirmSubmit = async () => {
    if (!tempValues) return;
    
    setIsLoading(true);
    setIsOpen(false);
    
    try {
      await jobService.create({
        title: tempValues.title,
        description: tempValues.description,
        total_amount: tempValues.total_amount,
        start_date: tempValues.start_date ? new Date(tempValues.start_date) : undefined,
        end_date: tempValues.end_date ? new Date(tempValues.end_date) : undefined,
      } as any);
      toast.success('Pengajuan project berhasil dikirim!');
      form.reset();
      onSuccess?.();
    } catch (error: any) {
      toast.error(error.message || 'Gagal mengirim pengajuan project');
    } finally {
      setIsLoading(false);
    }
  };

  const calculatedDp = tempValues ? tempValues.total_amount * 0.5 : 0;

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-700 dark:text-slate-300 font-bold text-[10px] tracking-widest uppercase">Judul Project</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="Contoh: Produksi Video Promosi IG" 
                    disabled={isLoading}
                    className="bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 rounded-xl h-11 focus-visible:ring-primary/20"
                    {...field} 
                  />
                </FormControl>
                <FormMessage className="text-[10px]" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-700 dark:text-slate-300 font-bold text-[10px] tracking-widest uppercase">Deskripsi Project</FormLabel>
                <FormControl>
                  <Textarea 
                    placeholder="Jelaskan detail kebutuhan agar kami dapat memberikan penawaran terbaik..." 
                    disabled={isLoading}
                    className="bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 rounded-xl min-h-[80px] resize-none focus-visible:ring-primary/20"
                    {...field} 
                  />
                </FormControl>
                <FormMessage className="text-[10px]" />
              </FormItem>
            )}
          />

          <div className="grid grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="start_date"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-slate-700 dark:text-slate-300 font-bold text-[10px] tracking-widest uppercase">Mulai Project</FormLabel>
                  <FormControl>
                    <Input 
                      type="date"
                      disabled={isLoading}
                      className="bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 rounded-xl h-11 focus-visible:ring-primary/20"
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage className="text-[10px]" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="end_date"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-slate-700 dark:text-slate-300 font-bold text-[10px] tracking-widest uppercase">Deadline Project</FormLabel>
                  <FormControl>
                    <Input 
                      type="date"
                      disabled={isLoading}
                      className="bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 rounded-xl h-11 focus-visible:ring-primary/20"
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage className="text-[10px]" />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="total_amount"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-700 dark:text-slate-300 font-bold text-[10px] tracking-widest uppercase">Estimasi Budget (Rp) - <span className="text-primary italic">DP 50%</span></FormLabel>
                <FormControl>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">Rp</span>
                    <Input 
                      type="text"
                      placeholder="cth: 100,000" 
                      disabled={isLoading}
                      className="bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 rounded-xl h-11 pl-10 focus-visible:ring-primary/20"
                      {...field}
                      value={field.value ? Number(field.value).toLocaleString('en-US') : ''}
                      onChange={(e) => {
                        const val = e.target.value.replace(/[^0-9]/g, '').slice(0, 13);
                        field.onChange(val ? Number(val) : 0);
                      }}
                    />
                  </div>
                </FormControl>
                <FormMessage className="text-[10px]" />
              </FormItem>
            )}
          />

          <Button 
            type="submit" 
            disabled={isLoading}
            className="cursor-pointer w-full h-12 rounded-xl font-bold bg-gradient-to-r from-primary to-blue-600 hover:brightness-110 shadow-lg shadow-primary/20 text-[14px] text-white transition-all active:scale-[0.98]"
          >
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Send className="mr-2 h-4 w-4" />
            )}
            Kirim Pengajuan
          </Button>
        </form>
      </Form>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-md bg-white dark:bg-[#0B0E14] border-primary/10 rounded-3xl p-8">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black tracking-tighter text-slate-900 dark:text-white">Konfirmasi Pengajuan</DialogTitle>
            <DialogDescription className="text-slate-500 dark:text-slate-400 font-medium">
              Mohon periksa kembali detail project Anda sebelum dikirim ke sistem.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-4">
            <div className="space-y-1 text-sm">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Judul Project</span>
              <p className="font-bold text-slate-900 dark:text-white leading-tight">{tempValues?.title}</p>
            </div>

            <div className="space-y-1 text-sm">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Deskripsi</span>
              <p className="font-medium text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">{tempValues?.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Mulai</span>
                <p className="font-bold text-slate-900 dark:text-white leading-tight tracking-tight italic">{tempValues?.start_date || '-'}</p>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Deadline</span>
                <p className="font-bold text-slate-900 dark:text-white leading-tight tracking-tight italic">{tempValues?.end_date || '-'}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 p-5 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5">
              <div className="space-y-1">
                <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">Total Budget</span>
                <p className="text-lg font-black text-slate-900 dark:text-white tracking-tighter">Rp {tempValues?.total_amount.toLocaleString()}</p>
              </div>
              <div className="space-y-1">
                <span className="text-[9px] font-black uppercase tracking-widest text-primary">DP (50%)</span>
                <p className="text-lg font-black text-primary tracking-tighter">Rp {calculatedDp.toLocaleString()}</p>
              </div>
            </div>
            
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
              <p className="text-[11px] font-bold text-amber-600 dark:text-amber-400 leading-relaxed italic">
                * Proyek akan berstatus DRAFT sampai Admin melakukan verifikasi dan Membuat Kontrak.
              </p>
            </div>
          </div>

          <DialogFooter className="gap-3 sm:gap-3">
            <Button 
              variant="outline" 
              onClick={() => setIsOpen(false)}
              className="rounded-2xl h-12 font-bold px-6 border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5"
            >
              Cek Lagi
            </Button>
            <Button 
              onClick={confirmSubmit}
              disabled={isLoading}
              className="cursor-pointer rounded-2xl h-12 font-black px-8 bg-primary hover:brightness-110 text-white shadow-xl shadow-primary/20"
            >
              Ya, Kirim Sekarang
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
