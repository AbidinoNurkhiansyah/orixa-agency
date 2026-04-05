"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { TalentSocialMedia } from "@/types";
import { cn } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import {
  Loader2,
  AlertCircle,
  ArrowLeft,
  User,
  Instagram,
  Youtube,
  Twitter,
  Facebook,
  ExternalLink,
  MapPin,
  Briefcase,
  Heart,
  Calendar,
  Wallet,
  CreditCard,
  ScanLine,
  Eye,
  MessageCircle,
  ImageIcon,
  Users,
  ChevronDown,
  Target,
  Smartphone,
  Pencil,
} from "lucide-react";
import { agencyService } from "@/services/agency-service";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";

// Helper: platform icon component
const PlatformIcon = ({ platform, className }: { platform: string; className?: string }) => {
  switch (platform) {
    case "instagram":
      return <Instagram className={className} />;
    case "youtube":
      return <Youtube className={className} />;
    case "x":
      return <Twitter className={className} />;
    case "facebook":
      return <Facebook className={className} />;
    case "tiktok":
      return (
        <span className={cn("font-black text-[9px]", className)}>TT</span>
      );
    default:
      return <ExternalLink className={className} />;
  }
};

// Helper: platform background color (flat, no gradient except IG)
const platformBg = (platform: string) => {
  switch (platform) {
    case "instagram":
      return "bg-pink-600 text-white";
    case "tiktok":
      return "bg-slate-900 text-white dark:bg-white dark:text-slate-900";
    case "youtube":
      return "bg-red-600 text-white";
    case "x":
      return "bg-black text-white dark:bg-white dark:text-black";
    case "facebook":
      return "bg-blue-600 text-white";
    default:
      return "bg-primary text-white";
  }
};

const platformLabel = (platform: string) => {
  if (platform === "tiktok") return "TikTok";
  if (platform === "x") return "X (Twitter)";
  return platform.charAt(0).toUpperCase() + platform.slice(1);
};

export default function DetailTalentPage() {
  const { id } = useParams();
  const router = useRouter();
  const talentId = parseInt(id as string);
  const [expandedSocial, setExpandedSocial] = useState<number | null>(0);

  const {
    data: talent,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["agency-talent", talentId],
    queryFn: () => agencyService.getTalentById(talentId),
    enabled: !!talentId,
  });

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
        <p className="text-slate-400 font-medium text-sm">
          Loading talent profile...
        </p>
      </div>
    );
  }

  if (error || !talent) {
    return (
      <div className="p-8 text-center bg-rose-50 rounded-2xl border border-rose-100 dark:bg-rose-500/5 dark:border-rose-500/20 mt-8">
        <AlertCircle className="w-10 h-10 text-rose-500 mx-auto mb-3" />
        <h3 className="text-base font-bold text-rose-900 dark:text-rose-100 mb-1">
          Talent Not Found
        </h3>
        <p className="text-rose-600 dark:text-rose-400 text-sm mb-6">
          The talent you are looking for might have been deleted or is
          unavailable.
        </p>
        <Button
          onClick={() => router.back()}
          variant="outline"
          className="gap-2 rounded-xl cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to List
        </Button>
      </div>
    );
  }

  const profile = talent.talentProfile;
  const initials = (talent.username || "??").substring(0, 2).toUpperCase();
  const avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${talent.username}`;

  const InfoRow = ({
    icon: Icon,
    label,
    value,
    mono,
    capitalize: cap,
  }: {
    icon: any;
    label: string;
    value: string | number | undefined;
    mono?: boolean;
    capitalize?: boolean;
  }) =>
    value ? (
      <div className="flex items-center justify-between py-2.5 border-b border-slate-50 dark:border-white/5 last:border-0">
        <div className="flex items-center gap-2.5 text-slate-500 dark:text-slate-400">
          <Icon className="w-3.5 h-3.5" />
          <span className="text-xs font-medium">{label}</span>
        </div>
        <span
          className={cn(
            "text-sm font-semibold text-slate-900 dark:text-white text-right max-w-[60%] truncate",
            mono && "font-mono",
            cap && "capitalize",
          )}
        >
          {value}
        </span>
      </div>
    ) : null;

  return (
    <div className="max-w-4xl mx-auto py-4">
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-6">
        <Button
          variant="ghost"
          onClick={() => router.push("/agency/management-talent")}
          className="group flex items-center gap-2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 transition-colors w-fit pl-0 hover:bg-transparent cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
          <span className="font-medium">Back to Management</span>
        </Button>

        <Link
          href={`/agency/management-talent/${talentId}/edit`}
          className="inline-flex items-center gap-2 text-xs font-bold text-primary bg-primary/10 hover:bg-primary/20 px-4 py-2 rounded-xl transition-colors"
        >
          <Pencil className="w-3.5 h-3.5" />
          Edit Talent
        </Link>
      </div>

      {/* Profile Header Card */}
      <div className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl p-6 mb-6">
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
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">
              {talent.email}
            </p>

            {/* Quick stats row */}
            <div className="flex flex-wrap items-center gap-3">
              {profile?.niche && (
                <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-white/5 px-3 py-1.5 rounded-lg">
                  <Target className="w-3.5 h-3.5 text-slate-400" />
                  <span className="font-semibold capitalize">
                    {profile.niche
                      .replace(/[\[\]"]/g, "")
                      .split(",")
                      .slice(0, 2)
                      .join(", ")}
                  </span>
                </div>
              )}
              {profile?.platform && (
                <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-white/5 px-3 py-1.5 rounded-lg">
                  <Smartphone className="w-3.5 h-3.5 text-slate-400" />
                  <span className="font-semibold capitalize">
                    {profile.platform}
                  </span>
                </div>
              )}
              <div className="flex items-center gap-1.5 text-xs bg-slate-50 dark:bg-white/5 px-3 py-1.5 rounded-lg">
                <Users className="w-3.5 h-3.5 text-slate-400" />
                <span className="font-bold text-slate-900 dark:text-white">
                  {new Intl.NumberFormat("id-ID", {
                    notation: "compact",
                    maximumFractionDigits: 1,
                  }).format(profile?.followers || 0)}
                </span>
                <span className="text-slate-500 font-medium">followers</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column - Details */}
        <div className="md:col-span-1 flex flex-col gap-5">
          {/* Personal Info */}
          <div className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl p-5">
            <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3">
              Personal Information
            </h3>
            <div className="space-y-0">
              <InfoRow icon={Calendar} label="Age" value={profile?.age ? `${profile.age} years` : undefined} />
              <InfoRow icon={User} label="Gender" value={profile?.gender?.replace(/_/g, " ")} capitalize />
              <InfoRow
                icon={MapPin}
                label="Location"
                value={
                  [profile?.domicile, profile?.regency, profile?.province]
                    .filter(Boolean)
                    .join(", ") || undefined
                }
                capitalize
              />
              <InfoRow icon={Briefcase} label="Job" value={profile?.job} capitalize />
              <InfoRow icon={Heart} label="Marital Status" value={profile?.marital_status} capitalize />
            </div>
          </div>

          {/* Payment Info */}
          <div className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl p-5">
            <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3">
              Payment Information
            </h3>
            {profile?.payout_bank ? (
              <div className="space-y-0">
                <InfoRow icon={Wallet} label="Bank" value={profile.payout_bank} />
                <InfoRow icon={CreditCard} label="Account No." value={profile.payout_account_number} mono />
                <InfoRow icon={User} label="Account Name" value={profile.payout_name} capitalize />
                {profile.payout_qr_path && (
                  <div className="pt-3">
                    <a
                      href={`http://localhost:8000/storage/${profile.payout_qr_path.replace("public/", "")}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-xs font-bold text-primary hover:underline"
                    >
                      <ScanLine className="w-3.5 h-3.5" />
                      View QRIS / Barcode
                    </a>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-sm text-slate-400 italic">
                No payment info provided.
              </p>
            )}
          </div>
        </div>

        {/* Right Column - Social Media */}
        <div className="md:col-span-2">
          {profile?.social_media && profile.social_media.length > 0 ? (
            <div className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-100 dark:border-white/5">
                <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                  Connected Platforms
                </h3>
              </div>

              <div className="p-4 flex flex-col gap-3">
                {profile.social_media.map(
                  (social: TalentSocialMedia, index: number) => {
                    const isExpanded = expandedSocial === index;

                    return (
                      <div
                        key={social.social_media_id}
                        className={cn(
                          "rounded-xl border transition-all duration-200 overflow-hidden",
                          isExpanded
                            ? "border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03]"
                            : "border-slate-100 dark:border-white/5 hover:border-slate-200 dark:hover:border-white/10",
                        )}
                      >
                        {/* Accordion Header */}
                        <div
                          onClick={() =>
                            setExpandedSocial(isExpanded ? null : index)
                          }
                          className="flex items-center justify-between p-3.5 cursor-pointer select-none"
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={cn(
                                "w-8 h-8 rounded-lg flex items-center justify-center",
                                platformBg(social.platform),
                              )}
                            >
                              <PlatformIcon
                                platform={social.platform}
                                className="w-3.5 h-3.5"
                              />
                            </div>

                            <div className="flex flex-col">
                              <span className="font-bold text-sm text-slate-900 dark:text-white">
                                {platformLabel(social.platform)}
                              </span>
                              <span className="text-[11px] text-slate-500">
                                @{social.username}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            {!isExpanded && (
                              <div className="hidden sm:flex items-center gap-2">
                                {social.followers_count > 0 && (
                                  <span className="text-[10px] font-bold text-slate-500 bg-slate-50 dark:bg-white/5 px-2 py-0.5 rounded-md">
                                    {new Intl.NumberFormat("id-ID", {
                                      notation: "compact",
                                    }).format(social.followers_count)}{" "}
                                    followers
                                  </span>
                                )}
                                {(social.engagement_rate ?? 0) > 0 && (
                                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 rounded-md">
                                    {social.engagement_rate}% ER
                                  </span>
                                )}
                              </div>
                            )}

                            <div
                              className={cn(
                                "p-1 rounded-md text-slate-400 transition-transform duration-200",
                                isExpanded && "rotate-180",
                              )}
                            >
                              <ChevronDown className="w-4 h-4" />
                            </div>
                          </div>
                        </div>

                        {/* Accordion Content */}
                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2, ease: "easeInOut" }}
                            >
                              <div className="px-3.5 pb-3.5 pt-0 border-t border-slate-100 dark:border-white/5">
                                {social.link && (
                                  <div className="mt-3 mb-3">
                                    <a
                                      href={social.link}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-primary transition-colors"
                                    >
                                      <ExternalLink className="w-3 h-3" />
                                      Visit Profile
                                    </a>
                                  </div>
                                )}

                                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                                  {[
                                    {
                                      icon: Users,
                                      label: "Followers",
                                      value: social.followers_count,
                                    },
                                    {
                                      icon: Heart,
                                      label: "Avg Likes",
                                      value: social.avg_likes,
                                    },
                                    {
                                      icon: MessageCircle,
                                      label: "Avg Comments",
                                      value: social.avg_comments,
                                    },
                                    {
                                      icon: Eye,
                                      label: "Avg Views",
                                      value: social.avg_views,
                                    },
                                    {
                                      icon: null,
                                      label: "Eng. Rate",
                                      value: social.engagement_rate,
                                      isRate: true,
                                    },
                                  ].map((stat, i) => (
                                    <div
                                      key={i}
                                      className="text-center bg-slate-50 dark:bg-white/5 py-3 px-2 rounded-lg"
                                    >
                                      {stat.icon && (
                                        <stat.icon className="w-3.5 h-3.5 text-slate-400 mx-auto mb-1" />
                                      )}
                                      <p className="text-[10px] font-semibold text-slate-400 uppercase mb-0.5">
                                        {stat.label}
                                      </p>
                                      <p
                                        className={cn(
                                          "text-sm font-bold",
                                          stat.isRate
                                            ? "text-emerald-600 dark:text-emerald-400"
                                            : "text-slate-800 dark:text-slate-200",
                                        )}
                                      >
                                        {stat.isRate
                                          ? stat.value
                                            ? `${stat.value}%`
                                            : "-"
                                          : stat.value
                                            ? new Intl.NumberFormat("id-ID", {
                                                notation: "compact",
                                              }).format(Number(stat.value))
                                            : "-"}
                                      </p>
                                    </div>
                                  ))}
                                </div>

                                {social.performance_screenshot_path && (
                                  <div className="mt-3 pt-3 border-t border-slate-100 dark:border-white/5 flex justify-end">
                                    <a
                                      href={`http://localhost:8000/storage/${social.performance_screenshot_path.replace("public/", "")}`}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-primary transition-colors"
                                    >
                                      <ImageIcon className="w-3.5 h-3.5" />
                                      View Performance Screenshot
                                    </a>
                                  </div>
                                )}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  },
                )}
              </div>
            </div>
          ) : (
            <div className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl p-8 text-center">
              <Users className="w-8 h-8 text-slate-200 dark:text-white/10 mx-auto mb-2" />
              <p className="text-sm text-slate-400">
                No social media profiles connected.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
