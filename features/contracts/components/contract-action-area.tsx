import { SignaturePad } from "./signature-pad";
import { Button } from "@/components/ui/button";
import { Download, ExternalLink, ShieldCheck } from "lucide-react";

interface ContractActionAreaProps {
  contractData: any;
  userRole: string; // 'ADMIN', 'AGENCY', 'TALENT'
  isFullySigned: boolean;
  iHaveSigned: boolean;
  handleSign: (base64Data: string) => Promise<void>;
}

export function ContractActionArea({
  contractData,
  userRole,
  isFullySigned,
  iHaveSigned,
  handleSign,
}: ContractActionAreaProps) {
  return (
    <div className="flex flex-col w-full">
      {/* SIGNATURE STATUS BOXES */}
      <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x border-b">
        {/* Section TTD Pihak Agency */}
        <div className="p-6 md:p-8 flex flex-col items-center text-center">
          <h4 className="font-semibold mb-1">Pihak Kedua (Client/Agency)</h4>
          <p className="text-sm text-muted-foreground mb-4">
            Mewakili entitas pemberi kerja.
          </p>

          {contractData.client_signed ? (
            <div className="w-full flex flex-col items-center p-4 bg-emerald-50/50 rounded-xl border border-emerald-100 dark:bg-emerald-500/10 dark:border-emerald-500/20">
              <ShieldCheck className="w-10 h-10 text-emerald-500 mb-2" />
              <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                Telah Disetujui
              </span>
            </div>
          ) : (
            <div className="w-full p-4 bg-muted/20 rounded-xl border border-dashed border-muted">
              <span className="text-sm text-muted-foreground">
                Menunggu Tanda Tangan...
              </span>
            </div>
          )}
        </div>

        {/* Section TTD Pihak Orixa */}
        <div className="p-6 md:p-8 flex flex-col items-center text-center">
          <h4 className="font-semibold mb-1">Pihak Pertama (Orixa Agency)</h4>
          <p className="text-sm text-muted-foreground mb-4">
            Mewakili institusi pelaksana.
          </p>

          {contractData.company_signed ? (
            <div className="w-full flex flex-col items-center p-4 bg-emerald-50/50 rounded-xl border border-emerald-100 dark:bg-emerald-500/10 dark:border-emerald-500/20">
              <ShieldCheck className="w-10 h-10 text-emerald-500 mb-2" />
              <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                Telah Disetujui
              </span>
            </div>
          ) : (
            <div className="w-full p-4 bg-muted/20 rounded-xl border border-dashed border-muted">
              <span className="text-sm text-muted-foreground">
                Menunggu Tanda Tangan...
              </span>
            </div>
          )}
        </div>
      </div>

      {/* INTERACTIVE SIGNATURE BLOCK */}
      <div className="p-6 md:p-8 bg-muted/5">
        {!isFullySigned && !iHaveSigned && (
          <div className="bg-background rounded-2xl p-6 shadow-sm border border-primary/20">
            <SignaturePad
              onSign={handleSign}
              title="Bubuhkan Tanda Tangan Anda"
            />
          </div>
        )}

        {isFullySigned && contractData.file_url && (
          <div className="flex flex-col sm:flex-row items-center justify-between p-6 bg-emerald-50/80 rounded-2xl border border-emerald-100 dark:bg-emerald-950/40 dark:border-emerald-900 gap-4">
            <div>
              <h4 className="font-semibold text-emerald-900 dark:text-emerald-100">
                Kontrak Legal Final
              </h4>
              <p className="text-sm text-emerald-700/80 dark:text-emerald-400/80 mt-1">
                Dokumen PDF telah digenerate secara resmi dan tersimpan permanen
                di cloud storage.
              </p>
            </div>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <Button
                asChild
                variant="outline"
                className="flex-1 bg-white dark:bg-transparent hover:bg-emerald-50 dark:hover:bg-emerald-900 border-emerald-200 dark:border-emerald-800"
              >
                <a
                  href={contractData.file_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="w-4 h-4 mr-2" /> Preview
                </a>
              </Button>
              <Button
                asChild
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/20"
              >
                <a href={contractData.file_url} download>
                  <Download className="w-4 h-4 mr-2" /> Unduh PDF
                </a>
              </Button>
            </div>
          </div>
        )}

        {!isFullySigned && iHaveSigned && (
          <div className="text-center p-6 text-muted-foreground text-sm font-medium">
            Terima kasih, tanda tangan Anda telah terekam di dalam sistem.{" "}
            <br className="hidden md:block" />
            Dokumen PDF legal akan diterbitkan otomatis begitu pihak lawan
            selesai menandatangani.
          </div>
        )}
      </div>
    </div>
  );
}
