'use client';

import { useState, useEffect } from 'react';
import { SignaturePad } from './signature-pad';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FileSignature, Download, ExternalLink, ShieldCheck, Clock } from 'lucide-react';
import { toast } from 'sonner';
import { apiClient } from '@/services/api-client';
import Image from 'next/image';
import orixaLogo from '@/assets/images/orixa-logo.png';
import { Roboto } from 'next/font/google';

import { ScrollArea } from '@/components/ui/scroll-area';

const roboto = Roboto({
  weight: ['400', '500', '700', '900'],
  subsets: ['latin'],
  display: 'swap',
});

interface ContractViewerProps {
  job: any;
  userRole: string; // 'ADMIN', 'AGENCY', 'TALENT'
  onSignedSuccess?: () => void;
}

export function ContractViewer({ job, userRole, onSignedSuccess }: ContractViewerProps) {
  const [contractData, setContractData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchContract = async () => {
    try {
      setIsLoading(true);
      const data = await apiClient(`/jobs/${job.job_id}/contract`);
      setContractData(data);
    } catch (e: any) {
      if (e.message !== 'Something went wrong') {
        toast.error('Gagal mengambil data kontrak.');
      }
      setContractData(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (job?.job_id) {
       fetchContract();
    }
  }, [job?.job_id]);

  const handleSign = async (base64Data: string) => {
    try {
      const data: any = await apiClient(`/jobs/${job.job_id}/contract/sign`, {
        method: 'POST',
        body: JSON.stringify({ signature: base64Data })
      });
      toast.success(data.message || 'Kontrak berhasil ditandatangani!');
      await fetchContract();
      if (onSignedSuccess) onSignedSuccess();
    } catch (e: any) {
      toast.error(e.message || 'Terjadi kesalahan saat menyimpan TTD.');
    }
  };

  if (isLoading) {
    return <div className="animate-pulse h-64 bg-muted/30 rounded-xl" />;
  }

  if (!contractData) {
    return (
      <Card className="border-dashed shadow-none bg-muted/10">
        <CardContent className="flex flex-col items-center justify-center p-12 text-center">
          <FileSignature className="w-12 h-12 text-muted-foreground/30 mb-4" />
          <h3 className="text-lg font-semibold mb-1">Kontrak Belum Tersedia</h3>
          <p className="text-sm text-muted-foreground max-w-sm">
            Draft kontrak untuk Job ini belum digenerate oleh sistem atau masih dalam tahap negosiasi.
          </p>
        </CardContent>
      </Card>
    );
  }

  const isFullySigned = contractData.status === 'SIGNED';
  const iHaveSigned = userRole === 'ADMIN' ? contractData.company_signed : contractData.client_signed;
  
  return (
    <Card className="shadow-sm border-border overflow-hidden">
      <CardHeader className="bg-muted/30 border-b pb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <CardTitle className="text-xl flex items-center gap-2">
              <FileSignature className="w-5 h-5 text-primary" /> Dokumen Legalitas
            </CardTitle>
            <CardDescription className="mt-1.5">
              Ref: <span className="font-mono text-muted-foreground bg-muted px-1.5 py-0.5 rounded">{contractData.contract_number}</span>
            </CardDescription>
          </div>
          
          <Badge 
            variant="outline" 
            className={
              isFullySigned 
                ? "bg-emerald-50 text-emerald-600 border-emerald-200" 
                : "bg-amber-50 text-amber-600 border-amber-200"
            }
          >
            {isFullySigned ? (
              <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5"/> CONTRACT_SIGNED</span>
            ) : (
              <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5"/> TAHAP_PENANDATANGANAN</span>
            )}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="p-0 flex flex-col">
        {/* CONTRACT TEXT PREVIEW (SCROLLABLE) */}
        {!isFullySigned && (
          <div className="bg-white dark:bg-[#12121a] border-b p-6 md:p-8">
            <h4 className="text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-4">Pratinjau Draf Kontrak</h4>
            
            <ScrollArea className="h-[500px] w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100/50 dark:bg-[#0a0a0f] p-2 sm:p-4 md:p-8 shadow-inner">
               
               {/* Kertas A4 Simulation */}
               <div className={`max-w-[800px] w-full mx-auto bg-white p-5 sm:p-8 md:p-12 shadow-md border border-slate-200 break-words ${roboto.className}`}>
                 
                 <div className="border-b-[3px] border-slate-900 pb-4 md:pb-6 mb-6 md:mb-8 relative flex flex-col md:flex-row items-center gap-4 md:gap-6 md:text-left text-center">
                    <div className="shrink-0 hidden md:block">
                       <Image src={orixaLogo} alt="Orixa Logo" width={64} height={64} className="object-contain" />
                    </div>
                    <div className="flex-1 w-full">
                       <div className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-2 md:gap-3 mb-1">
                          <div className="shrink-0 md:hidden block mb-1">
                             <Image src={orixaLogo} alt="Orixa Logo" width={48} height={48} className="object-contain" />
                          </div>
                          <h2 className="text-xl sm:text-2xl font-sans font-black text-slate-900 uppercase tracking-widest leading-tight">
                             Orixa Agency
                          </h2>
                       </div>
                       <h3 className="text-[10px] sm:text-[11px] font-sans font-bold text-slate-500 uppercase tracking-widest mb-1">
                          Penyedia Jasa Kampanye Digital Profesional
                       </h3>
                       <p className="text-[9px] sm:text-[10px] font-sans text-slate-400 max-w-[250px] md:max-w-none mx-auto md:mx-0">Jl. Teknologi No. 8, Jakarta Selatan 12345 • Telepon: (021) 555-1234</p>
                    </div>
                    <div className="w-full md:w-auto md:border-l md:border-slate-300 md:pl-6 shrink-0 mt-3 md:mt-0 pt-3 md:pt-0 border-t border-slate-100 md:border-t-0">
                       <p className="text-[9px] sm:text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Surat Perjanjian</p>
                       <p className="text-xs sm:text-sm font-mono text-slate-900 font-bold tracking-widest bg-slate-100 px-3 py-1 border border-slate-200 inline-block w-full md:w-auto break-all">
                          {contractData.contract_number}
                       </p>
                    </div>
                 </div>

                 <div className="font-sans text-xs sm:text-[13px] leading-relaxed text-slate-800 space-y-5 md:space-y-6 text-justify">
                    <p>
                      Pada hari ini, <strong>{new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</strong>, dalam sistem manajemen elektronik sah, kami yang bertanda tangan di bawah ini bersepakat untuk mengikatkan diri ke dalam Perjanjian Kerjasama (selanjutnya disebut "Perjanjian") antara pihak-pihak berikut:
                    </p>

                    <div className="bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-4">
                      <div className="flex flex-col md:flex-row gap-1 sm:gap-2">
                        <span className="font-bold md:w-[160px] shrink-0 text-slate-900">PIHAK PERTAMA</span>
                        <div className="flex-1 text-slate-700">
                           <span className="font-bold text-slate-900">PT Orixa Digital Agency</span><br/>
                           <span className="text-[10px] sm:text-xs">Bertindak selaku penyedia layanan/pelaksana manajerial kampanye digital.</span>
                        </div>
                      </div>
                      <div className="border-t border-slate-200/60"></div>
                      <div className="flex flex-col md:flex-row gap-1 sm:gap-2">
                        <span className="font-bold md:w-[160px] shrink-0 text-slate-900">PIHAK KEDUA</span>
                        <div className="flex-1 text-slate-700">
                           <span className="font-bold text-slate-900 uppercase">{job.client?.username || 'Client / Mitra'}</span><br/>
                           <span className="text-[10px] sm:text-xs">Bertindak selaku entitas pengiklan pemberi kerja/klien.</span>
                        </div>
                      </div>
                    </div>

                    <p>
                      Kedua belah pihak dalam kedudukan yang setara untuk selanjutnya sepakat terikat pada klausul-klausul berikut:
                    </p>

                    <div className="pl-3 sm:pl-4 border-l-2 border-slate-900 space-y-4 sm:space-y-5 mt-4 sm:mt-6">
                       <div>
                         <h4 className="font-bold text-slate-900 text-xs sm:text-sm uppercase tracking-wide">Pasal 1: Lingkup Pekerjaan</h4>
                         <p className="mt-1">
                           Pihak Pertama berkewajiban mengeksekusi kampanye pemasaran digital bertajuk <strong>"{job.title}"</strong> dengan rincian teknis operasional (Scope of Work) sesuai yang didefinisikan sebagai berikut: <br/>
                           <span className="italic block mt-1 px-2 sm:px-3 py-2 bg-slate-50 text-slate-600 border border-slate-200 text-[10px] sm:text-xs">
                             {job.sow || job.campaign_about || job.description || '-'}
                           </span>
                         </p>
                       </div>

                       <div>
                         <h4 className="font-bold text-slate-900 text-xs sm:text-sm uppercase tracking-wide">Pasal 2: Timeline Pelaksanaan</h4>
                         <p className="mt-1">
                           Masa berlaku operasional pekerjaan ini akan diaktifkan secara otomatis terhitung sejak tanggal <strong>{job.start_date || 'ditentukan'}</strong> hingga target kelulusan <strong>{job.end_date || 'Selesai'}</strong>. Keterlambatan di luar kesepakatan tertulis dapat ditinjau sebagai *Wanprestasi*.
                         </p>
                       </div>

                       <div>
                         <h4 className="font-bold text-slate-900 text-xs sm:text-sm uppercase tracking-wide">Pasal 3: Kompensasi Finansial</h4>
                         <p className="mt-1">
                           Pihak Kedua berkewajiban melunasi honorarium jasa kampanye kepada Pihak Pertama senilai total <strong>Rp {new Intl.NumberFormat('id-ID').format(job.total_amount)}</strong>, di mana kewajiban uang muka (Down Payment/DP) senilai minimum <strong>Rp {new Intl.NumberFormat('id-ID').format(job.dp_amount || 0)}</strong> harus dibayarkan sebelum tahap eksekusi diberlakukan.
                         </p>
                       </div>

                       <div>
                         <h4 className="font-bold text-slate-900 text-xs sm:text-sm uppercase tracking-wide">Pasal 4: Hak & Kewajiban</h4>
                         <p className="mt-1">
                           Setiap cetak biru maupun finalisasi material iklan yang diproduksi sepenuhnya sah untuk ditayangkan sebagai aset Pihak Kedua. Namun demikian, Pihak Pertama memiliki hak penuh mengatur regulasi di mana hak tayang tersebut berlaku. Kegagalan pelunasan termin tagihan berakibat pada penarikan mutlak seluruh Hak Intelektual konten.
                         </p>
                       </div>

                       <div>
                         <h4 className="font-bold text-slate-900 text-xs sm:text-sm uppercase tracking-wide">Pasal 5: Force Majeure & Pembatalan</h4>
                         <p className="mt-1">
                           Pembatalan sepihak tanpa alasan <em>Force Majeure</em> (Bencana alam, regulasi negara mendadak) sesudah persetujuan digital dibubuhkan, secara teknis akan membekukan seluruh uang muka (Down Payment) yang telah masuk ke dalam sistem kas Orixa Agency tanpa opsi pengembalian <em>(No Refund Policy)</em>.
                         </p>
                       </div>

                       <div>
                         <h4 className="font-bold text-slate-900 text-xs sm:text-sm uppercase tracking-wide">Pasal 6: Penyelesaian Perselisihan</h4>
                         <p className="mt-1">
                           Semua perselisihan yang mungkin timbul akibat penafsiran dan pelaksanaan Perjanjian ini akan diselesaikan secara musyawarah untuk mufakat. Apabila tidak tercapai kesepakatan, kedua belah pihak sepakat untuk menyelesaikannya sesuai kaidah hukum yang berlaku di wilayah domisili Pihak Pertama.
                         </p>
                       </div>
                    </div>

                    <div className="mt-8 sm:mt-12 text-center text-[8px] sm:text-[10px] text-slate-400 font-sans tracking-tight sm:tracking-widest border-t pt-4 uppercase">
                      Sebagai Pratinjau Antarmuka. Hasil Dokumen Cetak (PDF) Menggunakan Standar Hukum Yang Sama Dengan Stempel Terenkripsi Sistem Orixa.
                    </div>
                 </div>

               </div>
            </ScrollArea>
          </div>
        )}

        {/* SIGNATURE STATUS BOXES */}
        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x border-b">
           {/* Section TTD Pihak Agency */}
           <div className="p-6 md:p-8 flex flex-col items-center text-center">
              <h4 className="font-semibold mb-1">Pihak Kedua (Client/Agency)</h4>
              <p className="text-sm text-muted-foreground mb-4">Mewakili entitas pemberi kerja.</p>
              
              {contractData.client_signed ? (
                 <div className="w-full flex flex-col items-center p-4 bg-emerald-50/50 rounded-xl border border-emerald-100 dark:bg-emerald-500/10 dark:border-emerald-500/20">
                    <ShieldCheck className="w-10 h-10 text-emerald-500 mb-2" />
                    <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">Telah Disetujui</span>
                 </div>
              ) : (
                 <div className="w-full p-4 bg-muted/20 rounded-xl border border-dashed border-muted">
                    <span className="text-sm text-muted-foreground">Menunggu Tanda Tangan...</span>
                 </div>
              )}
           </div>

           {/* Section TTD Pihak Orixa */}
           <div className="p-6 md:p-8 flex flex-col items-center text-center">
              <h4 className="font-semibold mb-1">Pihak Pertama (Orixa Agency)</h4>
              <p className="text-sm text-muted-foreground mb-4">Mewakili institusi pelaksana.</p>
              
              {contractData.company_signed ? (
                 <div className="w-full flex flex-col items-center p-4 bg-emerald-50/50 rounded-xl border border-emerald-100 dark:bg-emerald-500/10 dark:border-emerald-500/20">
                    <ShieldCheck className="w-10 h-10 text-emerald-500 mb-2" />
                    <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">Telah Disetujui</span>
                 </div>
              ) : (
                 <div className="w-full p-4 bg-muted/20 rounded-xl border border-dashed border-muted">
                    <span className="text-sm text-muted-foreground">Menunggu Tanda Tangan...</span>
                 </div>
              )}
           </div>
        </div>

        {/* INTERACTIVE SIGNATURE BLOCK */}
        <div className="p-6 md:p-8 bg-muted/5">
          {!isFullySigned && !iHaveSigned && (
             <div className="bg-background rounded-2xl p-6 shadow-sm border border-primary/20">
               <SignaturePad onSign={handleSign} title="Bubuhkan Tanda Tangan Anda" />
             </div>
          )}

          {isFullySigned && contractData.file_url && (
            <div className="flex flex-col sm:flex-row items-center justify-between p-6 bg-emerald-50/80 rounded-2xl border border-emerald-100 dark:bg-emerald-950/40 dark:border-emerald-900 gap-4">
               <div>
                  <h4 className="font-semibold text-emerald-900 dark:text-emerald-100">Kontrak Legal Final</h4>
                  <p className="text-sm text-emerald-700/80 dark:text-emerald-400/80 mt-1">Dokumen PDF telah digenerate secara resmi dan tersimpan permanen di cloud storage.</p>
               </div>
               <div className="flex items-center gap-3 w-full sm:w-auto">
                 <Button asChild variant="outline" className="flex-1 bg-white dark:bg-transparent hover:bg-emerald-50 dark:hover:bg-emerald-900 border-emerald-200 dark:border-emerald-800">
                   <a href={contractData.file_url} target="_blank" rel="noopener noreferrer">
                     <ExternalLink className="w-4 h-4 mr-2" /> Preview
                   </a>
                 </Button>
                 <Button asChild className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/20">
                   <a href={contractData.file_url} download>
                     <Download className="w-4 h-4 mr-2" /> Unduh PDF
                   </a>
                 </Button>
               </div>
            </div>
          )}

          {!isFullySigned && iHaveSigned && (
             <div className="text-center p-6 text-muted-foreground text-sm font-medium">
                Terima kasih, tanda tangan Anda telah terekam di dalam sistem. <br className="hidden md:block"/>
                Dokumen PDF legal akan diterbitkan otomatis begitu pihak lawan selesai menandatangani.
             </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
