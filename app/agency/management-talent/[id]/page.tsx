"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import {
  Loader2, AlertCircle, ArrowLeft, User, MapPin, Briefcase,
  Heart, Calendar, Wallet, CreditCard, ScanLine, Users,
  Target, Smartphone, Pencil,
} from "lucide-react";
import { agencyService } from "@/services/agency-service";
import type { TalentSocialMedia } from "@/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { InfoRow } from "@/features/agency/components/talent-detail/info-row";
import { SocialAccordion } from "@/features/agency/components/talent-detail/social-accordion";
import { PlatformIcon } from "@/features/agency/components/talent-detail/platform-utils";

export default function DetailTalentPage() {
  const { id } = useParams();
  const router = useRouter();
  const talentId = parseInt(id as string);
  const [expandedSocial, setExpandedSocial] = useState<number | null>(0);

  const { data: talent, isLoading, error } = useQuery({
    queryKey: ["agency-talent", talentId],
    queryFn: () => agencyService.getTalentById(talentId),
    enabled: !!talentId,
  });

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
        <p className="text-slate-400 font-medium text-sm">Loading talent profile...</p>
      </div>
    );
  }

  if (error || !talent) {
    return (
      <div className="p-8 text-center bg-rose-50 rounded-2xl border border-rose-100 dark:bg-rose-500/5 dark:border-rose-500/20 mt-8">
        <AlertCircle className="w-10 h-10 text-rose-500 mx-auto mb-3" />
        <h3 className="text-base font-bold text-rose-900 dark:text-rose-100 mb-1">Talent Not Found</h3>
        <p className="text-rose-600 dark:text-rose-400 text-sm mb-6">
          The talent you are looking for might have been deleted or is unavailable.
        </p>
        <Button onClick={() => router.back()} variant="outline" className="gap-2 rounded-xl cursor-pointer">
          <ArrowLeft className="w-4 h-4" /> Back to List
        </Button>
      </div>
    );
  }

  const profile = talent.talentProfile;
  const initials = (talent.username || "??").substring(0, 2).toUpperCase();
  let avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${talent.username}`;

  if (profile?.profile_photo_path) {
    if (profile.profile_photo_path.startsWith("http")) {
      avatarUrl = profile.profile_photo_path;
    } else {
      const storageUrl =
        process.env.NEXT_PUBLIC_API_URL?.replace("/api", "/storage") ||
        "http://127.0.0.1:8000/storage";
      avatarUrl = `${storageUrl}/${profile.profile_photo_path}?t=${new Date(talent.updated_at).getTime()}`;
    }
  }
  const location = [profile?.domicile, profile?.regency, profile?.province].filter(Boolean).join(", ") || undefined;

  return (
    <div className="max-w-full">
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-4">
        <Button
          variant="ghost"
          onClick={() => router.push("/agency/management-talent")}
          className="group flex items-center gap-2 text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-slate-100 transition-colors w-fit pl-0 hover:bg-transparent cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5 transition-transform group-hover:text-primary" />
          <span className="font-medium">Back to Management</span>
        </Button>
        <Link
          href={`/agency/management-talent/${talentId}/edit`}
          className="inline-flex items-center gap-2 text-xs font-bold text-primary bg-primary/10 hover:bg-primary/20 px-4 py-2 rounded-xl transition-colors"
        >
          <Pencil className="w-3.5 h-3.5" /> Edit Talent
        </Link>
      </div>

      {/* Profile Header */}
      <div className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl p-6 mb-4">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
          <Avatar className="h-20 w-20 border-2 border-slate-100 dark:border-white/10 shrink-0">
            <AvatarImage src={avatarUrl} />
            <AvatarFallback className="text-xl font-bold bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-white">
              {initials}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-1">
              <h1 className="text-xl font-bold text-slate-900 dark:text-white capitalize tracking-tight">
                {profile?.full_name || talent.username}
              </h1>
              <Badge
                variant="outline"
                className={cn(
                  "rounded-lg px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider w-fit mx-auto sm:mx-0",
                  talent.status === "ACTIVE"
                    ? "bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20"
                    : "bg-slate-100 text-slate-500 border-slate-200 dark:bg-white/5 dark:text-slate-400 dark:border-white/10",
                )}
              >
                {talent.status}
              </Badge>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">{talent.email}</p>

            {/* Quick stats */}
            <div className="flex flex-wrap items-center gap-3">
              {profile?.niche && (
                <StatPill icon={Target} text={profile.niche.replace(/[\[\]"]/g, "").split(",").slice(0, 2).join(", ")} />
              )}

              {/* Per-platform followers from social_media */}
              {profile?.social_media && profile.social_media.length > 0 ? (
                profile.social_media.map((sm: TalentSocialMedia) => (
                  <div
                    key={sm.social_media_id}
                    className="flex items-center gap-1.5 text-xs bg-slate-50 dark:bg-white/5 px-3 py-1.5 rounded-lg"
                  >
                    <PlatformIcon platform={sm.platform} className="w-3.5 h-3.5 text-slate-400" />
                    <span className="font-bold text-slate-900 dark:text-white">
                      {new Intl.NumberFormat("id-ID", { notation: "compact", maximumFractionDigits: 1 }).format(sm.followers_count || 0)}
                    </span>
                  </div>
                ))
              ) : (
                /* Fallback to flat fields if no social_media */
                <>
                  {profile?.platform && <StatPill icon={Smartphone} text={profile.platform} />}
                  <div className="flex items-center gap-1.5 text-xs bg-slate-50 dark:bg-white/5 px-3 py-1.5 rounded-lg">
                    <Users className="w-3.5 h-3.5 text-slate-400" />
                    <span className="font-bold text-slate-900 dark:text-white">
                      {new Intl.NumberFormat("id-ID", { notation: "compact", maximumFractionDigits: 1 }).format(profile?.followers || 0)}
                    </span>
                    <span className="text-slate-500 font-medium">followers</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Left Column */}
        <div className="md:col-span-1 flex flex-col gap-4">
          <SectionCard title="Personal Information">
            <InfoRow icon={Calendar} label="Age" value={profile?.age ? `${profile.age} years` : undefined} />
            <InfoRow icon={User} label="Gender" value={profile?.gender?.replace(/_/g, " ")} capitalize />
            <InfoRow icon={MapPin} label="Location" value={location} capitalize />
            <InfoRow icon={Briefcase} label="Job" value={profile?.job} capitalize />
            <InfoRow icon={Heart} label="Marital Status" value={profile?.marital_status} capitalize />
          </SectionCard>

          <SectionCard title="Payment Information">
            {profile?.payout_bank ? (
              <>
                <InfoRow icon={Wallet} label="Bank" value={profile.payout_bank} />
                <InfoRow icon={CreditCard} label="Account No." value={profile.payout_account_number} mono />
                <InfoRow icon={User} label="Account Name" value={profile.payout_name} capitalize />
                {profile.payout_qr_path && (
                  <div className="pt-3 border-t border-slate-100 dark:border-white/5 mt-3">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                      <ScanLine className="w-3 h-3" /> QRIS / Barcode
                    </div>
                    <div className="rounded-xl border border-slate-200 dark:border-white/10 overflow-hidden bg-white dark:bg-white/5 p-2">
                      <img
                        src={`http://localhost:8000/storage/${profile.payout_qr_path.replace("public/", "")}`}
                        alt="QRIS / Barcode"
                        className="w-full max-w-[200px] h-auto rounded-lg mx-auto"
                      />
                    </div>
                  </div>
                )}
              </>
            ) : (
              <p className="text-sm text-slate-400 italic">No payment info provided.</p>
            )}
          </SectionCard>
        </div>

        {/* Right Column */}
        <div className="md:col-span-2">
          {profile?.social_media && profile.social_media.length > 0 ? (
            <SocialAccordion
              socialMedia={profile.social_media}
              expandedIndex={expandedSocial}
              onToggle={setExpandedSocial}
            />
          ) : (
            <div className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl p-8 text-center">
              <Users className="w-8 h-8 text-slate-200 dark:text-white/10 mx-auto mb-2" />
              <p className="text-sm text-slate-400">No social media profiles connected.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Tiny local helpers ── */

const StatPill = ({ icon: Icon, text }: { icon: any; text: string }) => (
  <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-white/5 px-3 py-1.5 rounded-lg">
    <Icon className="w-3.5 h-3.5 text-slate-400" />
    <span className="font-semibold capitalize">{text}</span>
  </div>
);

const SectionCard = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl p-5">
    <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3">{title}</h3>
    <div className="space-y-0">{children}</div>
  </div>
);
