"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  FileSignature,
  ShieldCheck,
  Clock,
} from "lucide-react";
import { toast } from "sonner";
import { apiClient } from "@/services/api-client";
import { ContractA4Preview } from "./contract-a4-preview";
import { ContractActionArea } from "./contract-action-area";

interface ContractViewerProps {
  job: any;
  userRole: string; // 'ADMIN', 'AGENCY', 'TALENT'
  onSignedSuccess?: () => void;
}

export function ContractViewer({
  job,
  userRole,
  onSignedSuccess,
}: ContractViewerProps) {
  const [contractData, setContractData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchContract = async () => {
    try {
      setIsLoading(true);
      const data = await apiClient(`/jobs/${job.job_id}/contract`);
      setContractData(data);
    } catch (e: any) {
      if (e.message !== "Something went wrong") {
        toast.error("Gagal mengambil data kontrak.");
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
        method: "POST",
        body: JSON.stringify({ signature: base64Data }),
      });
      toast.success(data.message || "Kontrak berhasil ditandatangani!");
      await fetchContract();
      if (onSignedSuccess) onSignedSuccess();
    } catch (e: any) {
      toast.error(e.message || "Terjadi kesalahan saat menyimpan TTD.");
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
            Draft kontrak untuk Job ini belum digenerate oleh sistem atau masih
            dalam tahap negosiasi.
          </p>
        </CardContent>
      </Card>
    );
  }

  const isFullySigned = contractData.status === "SIGNED";
  const iHaveSigned =
    userRole === "ADMIN"
      ? contractData.company_signed
      : contractData.client_signed;

  return (
    <Card className="shadow-sm border-border overflow-hidden">
      <CardHeader className="bg-muted/30 border-b pb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <CardTitle className="text-xl flex items-center gap-2">
              <FileSignature className="w-5 h-5 text-primary" /> Dokumen
              Legalitas
            </CardTitle>
            <CardDescription className="mt-1.5 flex items-center flex-wrap gap-2">
              <span>
                Ref:{" "}
                <span className="font-mono text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
                  {contractData.contract_number}
                </span>
              </span>
              <span className="inline-block w-1 h-1 rounded-full bg-slate-300"></span>
              <span>
                Diterbitkan:{" "}
                <span className="font-medium text-slate-600">
                  {contractData.created_at
                    ? new Date(contractData.created_at).toLocaleDateString(
                        "id-ID",
                        { day: "numeric", month: "long", year: "numeric" },
                      )
                    : "-"}
                </span>
              </span>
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
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" /> CONTRACT_SIGNED
              </span>
            ) : (
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> TAHAP_PENANDATANGANAN
              </span>
            )}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="p-0 flex flex-col">
        {/* CONTRACT TEXT PREVIEW (SCROLLABLE) */}
        {/* CONTRACT TEXT PREVIEW (SCROLLABLE A4) */}
        {!isFullySigned && (
           <ContractA4Preview job={job} contractData={contractData} />
        )}

        {/* SIGNATURE ACTIONS & STATUS */}
        <ContractActionArea
           contractData={contractData}
           userRole={userRole}
           isFullySigned={isFullySigned}
           iHaveSigned={iHaveSigned}
           handleSign={handleSign}
        />
      </CardContent>
    </Card>
  );
}
