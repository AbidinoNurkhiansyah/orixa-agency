"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
} from "lucide-react";
import { agencyService } from "@/services/agency-service";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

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
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
        <p className="text-slate-500 font-bold animate-pulse text-sm tracking-widest">
          Loading talent profile...
        </p>
      </div>
    );
  }

  if (error || !talent) {
    return (
      <div className="p-8 text-center bg-rose-50 rounded-[32px] border border-rose-100 dark:bg-rose-500/5 dark:border-rose-500/20 mt-8">
        <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-4" />
        <h3 className="text-lg font-bold text-rose-900 dark:text-rose-100 mb-2">
          Talent Not Found
        </h3>
        <p className="text-rose-600 dark:text-rose-400 text-sm mb-6">
          The talent you are looking for might have been deleted or is
          unavailable.
        </p>
        <Button
          onClick={() => router.back()}
          variant="outline"
          className="gap-2"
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

  return (
    <div className="max-w-4xl mx-auto py-6">
      {/* Back Button */}
      <div className="mb-6">
        <Button
          variant="ghost"
          onClick={() => router.push("/agency/management-talent")}
          className="group flex items-center gap-2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 transition-colors w-fit pl-0 hover:bg-transparent"
        >
          <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
          <span className="font-medium">Back to Management</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column - Main Profile Info */}
        <div className="md:col-span-1 flex flex-col gap-6">
          <Card className="rounded-[24px] overflow-hidden shadow-sm border-slate-100/50 dark:border-white/5">
            <div className="h-24 bg-gradient-to-br from-primary/20 via-primary/10 to-transparent"></div>
            <CardContent className="pt-0 -mt-12 text-center pb-6">
              <Avatar className="h-24 w-24 mx-auto border-4 border-white dark:border-[#12121a] shadow-sm mb-4">
                <AvatarImage src={avatarUrl} />
                <AvatarFallback className="text-2xl font-bold bg-primary text-white">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-1 capitalize">
                {profile?.full_name || talent.username}
              </h2>
              <p className="text-sm font-medium text-slate-500 mb-4">
                {talent.email}
              </p>

              <Badge
                variant="outline"
                className={`rounded-xl px-4 py-1.5 text-xs font-bold uppercase tracking-wider ${
                  talent.status === "ACTIVE"
                    ? "bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20"
                    : "bg-rose-50 text-rose-600 border-rose-100 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20"
                }`}
              >
                {talent.status}
              </Badge>
            </CardContent>
          </Card>

          <Card className="rounded-[24px] shadow-sm border-slate-100/50 dark:border-white/5">
            <CardHeader className="pb-4">
              <CardTitle className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {profile?.age && (
                <div className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <span>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {profile.age}
                    </span>{" "}
                    years old
                  </span>
                </div>
              )}
              {profile?.gender && (
                <div className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
                  <User className="w-4 h-4 text-slate-400" />
                  <span className="capitalize">
                    {profile.gender.replace(/_/g, " ")}
                  </span>
                </div>
              )}
              {(profile?.domicile || profile?.province || profile?.regency) && (
                <div className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300">
                  <MapPin className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                  <span className="capitalize leading-relaxed">
                    {[
                      profile.domicile,
                      profile.village,
                      profile.district,
                      profile.regency,
                      profile.province,
                    ]
                      .filter(Boolean)
                      .join(", ")}
                  </span>
                </div>
              )}
              {profile?.job && (
                <div className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
                  <Briefcase className="w-4 h-4 text-slate-400" />
                  <span className="capitalize">{profile.job}</span>
                </div>
              )}
              {profile?.marital_status && (
                <div className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
                  <Heart className="w-4 h-4 text-slate-400" />
                  <span className="capitalize">{profile.marital_status}</span>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Payment Information */}
          <Card className="rounded-[24px] shadow-sm border-slate-100/50 dark:border-white/5">
            <CardHeader className="pb-4">
              <CardTitle className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Payment Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {profile?.payout_bank ? (
                <>
                  <div className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
                    <Wallet className="w-4 h-4 text-slate-400" />
                    <span className="font-bold text-slate-900 dark:text-white uppercase">
                      {profile.payout_bank}
                    </span>
                  </div>
                  {profile.payout_account_number && (
                    <div className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
                      <CreditCard className="w-4 h-4 text-slate-400" />
                      <span className="font-mono font-medium text-slate-900 dark:text-white">
                        {profile.payout_account_number}
                      </span>
                    </div>
                  )}
                  {profile.payout_name && (
                    <div className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
                      <User className="w-4 h-4 text-slate-400" />
                      <span className="capitalize">{profile.payout_name}</span>
                    </div>
                  )}
                  {profile.payout_qr_path && (
                    <div className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300 pt-2">
                      <ScanLine className="w-4 h-4 text-slate-400" />
                      <a
                        href={`http://localhost:8000/storage/${profile.payout_qr_path.replace("public/", "")}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-primary hover:underline font-bold transition-colors"
                      >
                        View QRIS / Barcode
                      </a>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-sm text-slate-500 italic">
                  No payment info provided.
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Stats and Details */}
        <div className="md:col-span-2 flex flex-col gap-6">
          {/* Main Professional Highlight */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {/* Metric 1: Niche */}
            <Card className="rounded-[24px] border border-primary/10 shadow-lg shadow-primary/5 bg-gradient-to-br from-white to-primary/[0.02] dark:from-white/5 dark:to-white/[0.01] relative overflow-hidden group hover:border-primary/20 transition-colors">
              <div className="absolute -right-8 -top-8 w-32 h-32 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-all duration-500"></div>
              <CardContent className="p-6 relative">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-xl bg-primary/10 dark:bg-primary/20 text-primary">
                    <Target className="w-5 h-5" />
                  </div>
                  <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">
                    Expertise
                  </h3>
                </div>
                <div>
                  <p className="text-xl font-bold tracking-tight text-slate-900 dark:text-white capitalize line-clamp-2 leading-tight">
                    {profile?.niche
                      ? profile.niche
                          .replace(/[\[\]"]/g, "")
                          .split(",")
                          .slice(0, 3)
                          .join(", ")
                      : "-"}
                  </p>
                  {profile?.niche && profile.niche.split(",").length > 3 && (
                    <p className="text-[10px] text-slate-500 font-medium mt-1">
                      + {profile.niche.split(",").length - 3} lainnya
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Metric 2: Platform */}
            <Card className="rounded-[24px] border border-blue-500/10 shadow-lg shadow-blue-500/5 bg-gradient-to-br from-white to-blue-500/[0.02] dark:from-white/5 dark:to-blue-500/[0.02] relative overflow-hidden group hover:border-blue-500/20 transition-colors">
              <div className="absolute -right-8 -top-8 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-all duration-500"></div>
              <CardContent className="p-6 relative">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-500">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">
                    Main Stage
                  </h3>
                </div>
                <div>
                  <p className="text-xl font-bold tracking-tight text-slate-900 dark:text-white capitalize">
                    {profile?.platform || "Unknown"}
                  </p>
                  <p className="text-[10px] text-slate-500 font-medium mt-1">
                    Primary focus platform
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Metric 3: Followers */}
            <Card className="rounded-[24px] border border-emerald-500/10 shadow-lg shadow-emerald-500/5 bg-gradient-to-br from-white to-emerald-500/[0.02] dark:from-white/5 dark:to-emerald-500/[0.02] relative overflow-hidden group hover:border-emerald-500/20 transition-colors">
              <div className="absolute -right-8 -top-8 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl group-hover:bg-emerald-500/20 transition-all duration-500"></div>
              <CardContent className="p-6 relative">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-500">
                    <Users className="w-5 h-5" />
                  </div>
                  <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">
                    Audience
                  </h3>
                </div>
                <div>
                  <p className="text-3xl font-black tracking-tighter text-emerald-600 dark:text-emerald-400">
                    {new Intl.NumberFormat("id-ID", {
                      notation: "compact",
                      maximumFractionDigits: 1,
                    }).format(profile?.followers || 0)}
                  </p>
                  <p className="text-[10px] text-slate-500 font-medium mt-1">
                    Total followers count
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Connected Accounts */}
          {profile?.social_media && profile.social_media.length > 0 && (
            <Card className="rounded-[24px] shadow-sm border-slate-100/50 dark:border-white/5">
              <div className="bg-slate-50 dark:bg-white/5 px-6 py-4 border-b border-slate-100 dark:border-white/5">
                <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                  Connected Platforms
                </h3>
              </div>
              <CardContent className="p-6 flex flex-col gap-4">
                {profile.social_media.map(
                  (social: TalentSocialMedia, index: number) => {
                    const isExpanded = expandedSocial === index;

                    return (
                      <div
                        key={social.social_media_id}
                        className={cn(
                          "rounded-2xl border transition-all duration-300 overflow-hidden",
                          isExpanded
                            ? "ring-2 ring-primary/10 border-primary/20 bg-slate-50/50 dark:bg-white/[0.04]"
                            : "border-slate-100 dark:border-white/5 bg-slate-50/30 dark:bg-white/[0.02] hover:bg-slate-50 hover:border-slate-200 dark:hover:bg-white/5",
                        )}
                      >
                        {/* Accordion Header */}
                        <div
                          onClick={() =>
                            setExpandedSocial(isExpanded ? null : index)
                          }
                          className="flex items-center justify-between p-4 cursor-pointer select-none"
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={cn(
                                "p-2 rounded-xl flex items-center justify-center",
                                social.platform === "instagram" &&
                                  "bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 text-white",
                                social.platform === "tiktok" &&
                                  "bg-slate-900 text-white dark:bg-white dark:text-slate-900",
                                social.platform === "youtube" &&
                                  "bg-red-600 text-white",
                                social.platform === "x" &&
                                  "bg-black text-white dark:bg-white dark:text-black",
                                social.platform === "facebook" &&
                                  "bg-blue-600 text-white",
                                ![
                                  "instagram",
                                  "tiktok",
                                  "youtube",
                                  "x",
                                  "facebook",
                                ].includes(social.platform) &&
                                  "bg-primary text-white",
                              )}
                            >
                              {social.platform === "instagram" && (
                                <Instagram className="w-4 h-4" />
                              )}
                              {social.platform === "tiktok" && (
                                <span className="font-bold text-[10px]">
                                  TT
                                </span>
                              )}
                              {social.platform === "youtube" && (
                                <Youtube className="w-4 h-4" />
                              )}
                              {social.platform === "x" && (
                                <Twitter className="w-4 h-4" />
                              )}
                              {social.platform === "facebook" && (
                                <Facebook className="w-4 h-4" />
                              )}
                              {![
                                "instagram",
                                "tiktok",
                                "youtube",
                                "x",
                                "facebook",
                              ].includes(social.platform) && (
                                <ExternalLink className="w-4 h-4" />
                              )}
                            </div>

                            <div className="flex flex-col">
                              <span className="font-bold text-sm text-slate-900 dark:text-white capitalize">
                                {social.platform !== "tiktok"
                                  ? social.platform
                                  : "TikTok"}
                              </span>
                              <span className="text-xs font-bold text-slate-500">
                                @{social.username}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            {!isExpanded && (
                              <div className="hidden sm:flex items-center gap-2">
                                {social.followers_count > 0 && (
                                  <div className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/10 text-[10px] font-bold text-slate-500">
                                    <Users className="w-3 h-3 text-primary" />
                                    {new Intl.NumberFormat("id-ID", {
                                      notation: "compact",
                                    }).format(social.followers_count)}
                                  </div>
                                )}
                                {social.engagement_rate && (
                                  <div className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-500/10 text-[10px] font-bold text-emerald-600 border border-emerald-100 dark:border-emerald-500/20">
                                    {social.engagement_rate}% ER
                                  </div>
                                )}
                              </div>
                            )}

                            <div
                              className={cn(
                                "p-1.5 rounded-lg bg-slate-100 dark:bg-white/10 text-slate-400 transition-transform duration-300",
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
                              transition={{ duration: 0.3, ease: "easeInOut" }}
                            >
                              <div className="p-4 pt-0 border-t border-slate-100 dark:border-white/5 mt-2">
                                {social.link && (
                                  <div className="mb-4 pt-2">
                                    <a
                                      href={social.link}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-primary transition-colors w-fit bg-slate-100 dark:bg-white/5 py-1.5 px-3 rounded-full"
                                    >
                                      <ExternalLink className="w-3 h-3" />
                                      Visit Profile Link
                                    </a>
                                  </div>
                                )}

                                <div className="grid grid-cols-2 lg:grid-cols-5 gap-2">
                                  <div className="text-center bg-white dark:bg-[#12121a] py-3 rounded-xl border border-slate-100 dark:border-white/5">
                                    <Users className="w-4 h-4 text-slate-400 mx-auto mb-1.5" />
                                    <p className="text-[10px] font-bold text-slate-400 uppercase hidden sm:block">
                                      Followers
                                    </p>
                                    <p
                                      className="text-sm font-bold text-slate-800 dark:text-slate-200"
                                      title={social.followers_count.toString()}
                                    >
                                      {new Intl.NumberFormat("id-ID", {
                                        notation: "compact",
                                      }).format(social.followers_count)}
                                    </p>
                                  </div>
                                  <div className="text-center bg-white dark:bg-[#12121a] py-3 rounded-xl border border-slate-100 dark:border-white/5">
                                    <Heart className="w-4 h-4 text-slate-400 mx-auto mb-1.5" />
                                    <p className="text-[10px] font-bold text-slate-400 uppercase hidden sm:block">
                                      Avg Likes
                                    </p>
                                    <p
                                      className="text-sm font-bold text-slate-800 dark:text-slate-200"
                                      title={social.avg_likes.toString()}
                                    >
                                      {new Intl.NumberFormat("id-ID", {
                                        notation: "compact",
                                      }).format(social.avg_likes)}
                                    </p>
                                  </div>
                                  <div className="text-center bg-white dark:bg-[#12121a] py-3 rounded-xl border border-slate-100 dark:border-white/5">
                                    <MessageCircle className="w-4 h-4 text-slate-400 mx-auto mb-1.5" />
                                    <p className="text-[10px] font-bold text-slate-400 uppercase hidden sm:block">
                                      Avg Comments
                                    </p>
                                    <p
                                      className="text-sm font-bold text-slate-800 dark:text-slate-200"
                                      title={
                                        social.avg_comments?.toString() || "0"
                                      }
                                    >
                                      {social.avg_comments
                                        ? new Intl.NumberFormat("id-ID", {
                                            notation: "compact",
                                          }).format(social.avg_comments)
                                        : "-"}
                                    </p>
                                  </div>
                                  <div className="text-center bg-white dark:bg-[#12121a] py-3 rounded-xl border border-slate-100 dark:border-white/5">
                                    <Eye className="w-4 h-4 text-slate-400 mx-auto mb-1.5" />
                                    <p className="text-[10px] font-bold text-slate-400 uppercase hidden sm:block">
                                      Avg Views
                                    </p>
                                    <p
                                      className="text-sm font-bold text-slate-800 dark:text-slate-200"
                                      title={
                                        social.avg_views?.toString() || "0"
                                      }
                                    >
                                      {social.avg_views
                                        ? new Intl.NumberFormat("id-ID", {
                                            notation: "compact",
                                          }).format(social.avg_views)
                                        : "-"}
                                    </p>
                                  </div>
                                  <div className="text-center bg-white dark:bg-[#12121a] py-3 rounded-xl border border-slate-100 dark:border-white/5 flex flex-col justify-center">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">
                                      Eng. Rate
                                    </p>
                                    <p className="text-sm font-bold text-emerald-600 dark:text-emerald-500">
                                      {social.engagement_rate
                                        ? `${social.engagement_rate}%`
                                        : "-"}
                                    </p>
                                  </div>
                                </div>

                                {social.performance_screenshot_path && (
                                  <div className="mt-4 pt-4 border-t border-slate-100 dark:border-white/5 flex justify-end">
                                    <a
                                      href={`http://localhost:8000/storage/${social.performance_screenshot_path.replace("public/", "")}`}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-primary transition-colors bg-white dark:bg-[#12121a] py-2 px-4 rounded-xl border border-slate-100 dark:border-white/5"
                                    >
                                      <ImageIcon className="w-4 h-4" />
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
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
