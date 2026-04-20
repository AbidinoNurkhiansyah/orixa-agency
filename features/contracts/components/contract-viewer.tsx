'use client';

import { useState, useEffect } from 'react';
import { SignaturePad } from './signature-pad';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FileSignature, Download, ExternalLink, ShieldCheck, Clock } from 'lucide-react';
import { toast } from 'sonner';
import { apiClient } from '@/services/api-client';

interface ContractViewerProps {
  jobId: number;
  userRole: string; // 'ADMIN', 'AGENCY', 'TALENT'
  onSignedSuccess?: () => void;
}

export function ContractViewer({ jobId, userRole, onSignedSuccess }: ContractViewerProps) {
  const [contractData, setContractData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchContract = async () => {
    try {
      setIsLoading(true);
      const data = await apiClient(`/jobs/${jobId}/contract`);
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
    fetchContract();
  }, [jobId]);

  const handleSign = async (base64Data: string) => {
    try {
      const data: any = await apiClient(`/jobs/${jobId}/contract/sign`, {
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
    <Card className="shadow-sm border-border">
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
      
      <CardContent className="p-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x border-b">
           {/* Section TTD Pihak Agency */}
           <div className="p-6 md:p-8 flex flex-col items-center text-center">
              <h4 className="font-semibold mb-1">Pihak Kedua (Client/Agency)</h4>
              <p className="text-sm text-muted-foreground mb-4">Mewakili entitas pemberi kerja.</p>
              
              {contractData.client_signed ? (
                 <div className="w-full flex flex-col items-center p-4 bg-emerald-50/50 rounded-xl border border-emerald-100">
                    <ShieldCheck className="w-10 h-10 text-emerald-500 mb-2" />
                    <span className="text-sm font-semibold text-emerald-700">Telah Disetujui</span>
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
              <p className="text-sm text-muted-foreground mb-4">Mewakili institusi eksekutor kampanye.</p>
              
              {contractData.company_signed ? (
                 <div className="w-full flex flex-col items-center p-4 bg-emerald-50/50 rounded-xl border border-emerald-100">
                    <ShieldCheck className="w-10 h-10 text-emerald-500 mb-2" />
                    <span className="text-sm font-semibold text-emerald-700">Telah Disetujui</span>
                 </div>
              ) : (
                 <div className="w-full p-4 bg-muted/20 rounded-xl border border-dashed border-muted">
                    <span className="text-sm text-muted-foreground">Menunggu Tanda Tangan...</span>
                 </div>
              )}
           </div>
        </div>

        <div className="p-6 md:p-8 bg-muted/5">
          {!isFullySigned && !iHaveSigned && (
             <div className="bg-background rounded-2xl p-6 shadow-sm border">
               <SignaturePad onSign={handleSign} title="Bubuhkan Tanda Tangan Anda" />
             </div>
          )}

          {isFullySigned && contractData.file_url && (
            <div className="flex flex-col sm:flex-row items-center justify-between p-6 bg-emerald-50/80 rounded-2xl border border-emerald-100 gap-4">
               <div>
                  <h4 className="font-semibold text-emerald-900">Kontrak Legal Final</h4>
                  <p className="text-sm text-emerald-700/80 mt-1">Dokumen PDF telah digenerate secara resmi dan tersimpan permanen di server.</p>
               </div>
               <div className="flex items-center gap-3 w-full sm:w-auto">
                 <Button asChild variant="outline" className="flex-1 bg-white hover:bg-emerald-50 border-emerald-200">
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
             <div className="text-center p-6 text-muted-foreground text-sm">
                Terima kasih, tanda tangan Anda telah terekam. Dokumen PDF akan digenerate otomatis begitu pihak lawan telah memberikan persetujuan.
             </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
