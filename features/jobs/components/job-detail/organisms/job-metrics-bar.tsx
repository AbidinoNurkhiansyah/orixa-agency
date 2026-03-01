import { MetricCard } from "../molecules/metric-card";
import { Calendar, Wallet, CreditCard, Users } from "lucide-react";
import { Job } from "@/types";
import { parseISO, isValid, differenceInDays } from "date-fns";

interface JobMetricsBarProps {
  job: Job;
}

export function JobMetricsBar({ job }: JobMetricsBarProps) {
  const totalInfluencers = (job.influencer_categories || []).reduce(
    (sum, cat) => sum + (cat.count || 0),
    0,
  );

  const campaignDuration = (() => {
    if (!job.campaign_start_date || !job.campaign_end_date) return "TBA";
    const start = parseISO(job.campaign_start_date);
    const end = parseISO(job.campaign_end_date);
    if (!isValid(start) || !isValid(end)) return "TBA";
    const days = differenceInDays(end, start);
    return `${days} Hari`;
  })();

  const formatCurrency = (amount: number) => {
    if (amount >= 1_000_000) {
      return `Rp ${(amount / 1_000_000).toLocaleString("id-ID")}Jt`;
    }
    return `Rp ${amount.toLocaleString("id-ID")}`;
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-2">
      <MetricCard
        icon={Wallet}
        label="Total Budget"
        value={formatCurrency(Number(job.total_amount))}
        subValue="Nilai Kontrak"
        color="text-emerald-500"
        iconBg="bg-emerald-100 dark:bg-emerald-500/10"
      />
      <MetricCard
        icon={CreditCard}
        label="DP Amount"
        value={formatCurrency(Number(job.dp_amount))}
        subValue="Pembayaran Awal (50%)"
        color="text-primary"
        iconBg="bg-primary/10"
      />
      <MetricCard
        icon={Users}
        label="Total Influencer"
        value={`${totalInfluencers} Orang`}
        subValue={`${(job.influencer_categories || []).length} Kategori`}
        color="text-violet-500"
        iconBg="bg-violet-100 dark:bg-violet-500/10"
      />
      <MetricCard
        icon={Calendar}
        label="Durasi Campaign"
        value={campaignDuration}
        subValue="Periode Aktif"
        color="text-amber-500"
        iconBg="bg-amber-100 dark:bg-amber-500/10"
      />
    </div>
  );
}
