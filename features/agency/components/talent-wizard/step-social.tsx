import { useFormContext, useFieldArray } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { TalentFormValues } from "./schema";
import { Button } from "@/components/ui/button";
import {
  Plus,
  Trash2,
  Share2,
  Instagram,
  Youtube,
  Users,
  Eye,
  TrendingUp,
  Link as LinkIcon,
  AlertTriangle,
  Heart,
  MessageCircle,
  Upload,
  Loader2,
  X,
  FileText,
  Facebook,
  Twitter,
  ChevronDown,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { uploadService } from "@/services/upload-service";
import { toast } from "sonner";
import React, { useState, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

// Custom TikTok Icon because it's not in Lucide regular
const TikTokIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    stroke="none"
  >
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.03 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-1.13-.31-2.34-.23-3.41.33-.71.38-1.24 1.03-1.51 1.8-.19.52-.16 1.09-.04 1.63.15.6.43 1.15.86 1.61.46.47 1.05.81 1.69.96.64.16 1.34.1 1.95-.15.81-.32 1.48-.96 1.78-1.75.14-.49.16-1.01.15-1.52-.01-4.74-.01-9.48-.02-14.22Z" />
  </svg>
);

const XIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    stroke="none"
  >
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932 6.064-6.932zm-1.294 19.497h2.039L6.482 3.239H4.293L17.607 20.65z" />
  </svg>
);

const ShopeeIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    stroke="none"
  >
    <path d="M22.95 9.043c-.453-.941-1.233-1.897-2.73-2.812L12.433 1.002a1.006 1.006 0 0 0-.585-.187c-.201 0-.401.06-.575.176L3.437 6.22C1.94 7.135 1.16 8.09 1.107 9.032.932 12.182 1 18.272 1 19.336a1.674 1.674 0 0 0 1.383 1.657l9.462 1.996c.041.008.081.012.122.012s.081-.004.122-.012l9.462-1.996A1.674 1.674 0 0 0 23 19.336c0-1.064.068-7.154-.107-10.304-.15-.05-.333-.067-.508-.025l-1.01.213L22.95 9.043ZM12 4.492l6.095 3.657-6.095 1.284L5.905 8.149 12 4.492Zm-9 14.844v-9.332l8 1.685v9.54l-8-1.893Zm18 0l-8 1.893v-9.54l8-1.685v9.332Z" />
  </svg>
);

const PlatformIcon = ({
  platform,
  className,
}: {
  platform: string;
  className?: string;
}) => {
  switch (platform.toLowerCase()) {
    case "instagram":
      return <Instagram className={className} />;
    case "tiktok":
      return <TikTokIcon className={className} />;
    case "youtube":
      return <Youtube className={className} />;
    case "x":
      return <XIcon className={className} />;
    case "facebook":
      return <Facebook className={className} />;
    case "shopee":
      return <ShopeeIcon className={className} />;
    default:
      return <Share2 className={className} />;
  }
};

const PlatformColor = (platform: string) => {
  switch (platform.toLowerCase()) {
    case "instagram":
      return "bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 text-white";
    case "tiktok":
      return "bg-slate-900 text-white dark:bg-white dark:text-slate-900";
    case "youtube":
      return "bg-[#FF0000] text-white";
    case "x":
      return "bg-black text-white dark:bg-white dark:text-black";
    case "facebook":
      return "bg-[#1877F2] text-white";
    case "shopee":
      return "bg-[#EE4D2D] text-white";
    default:
      return "bg-primary text-white";
  }
};

const getPlatformLabel = (platform: string) => {
  switch (platform) {
    case "x":
      return "X (Twitter)";
    case "shopee":
      return "Shopee Video";
    default:
      return platform.charAt(0).toUpperCase() + platform.slice(1);
  }
};

const formatNumber = (value: number | string) => {
  if (value === "" || value === undefined || value === null) return "";
  const num =
    typeof value === "string" ? value.replace(/\D/g, "") : value.toString();
  if (num === "") return "";
  return new Intl.NumberFormat("id-ID").format(parseInt(num));
};

const parseNumber = (value: string) => {
  return value.replace(/\D/g, "");
};

const parseDecimal = (value: string) => {
  // Ganti koma ke titik agar seragam
  let val = value.replace(/,/g, ".");
  // Hanya izinkan angka dan satu titik desimal
  val = val.replace(/[^0-9.]/g, "");
  const parts = val.split(".");
  if (parts.length > 2) {
    val = parts[0] + "." + parts.slice(1).join("");
  }
  return val;
};

const getImageUrl = (path: string | undefined | null) => {
  if (!path) return null;
  if (path.startsWith("http")) return path;
  const storageUrl =
    process.env.NEXT_PUBLIC_API_URL?.replace("/api", "/storage") ||
    "http://127.0.0.1:8000/storage";
  return `${storageUrl}/${path}`;
};

const ALL_PLATFORMS = [
  "instagram",
  "tiktok",
  "youtube",
  "x",
  "facebook",
  "shopee",
] as const;

export const StepSocial = () => {
  const { control, setValue, watch } = useFormContext<TalentFormValues>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "social_media",
  });

  const [uploadingIndex, setUploadingIndex] = useState<number | null>(null);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const socialMedia = watch("social_media");

  const isMaxReached = fields.length >= ALL_PLATFORMS.length;

  const handleAddNew = () => {
    const currentPlatforms = fields.map((f) => f.platform);
    const available = ALL_PLATFORMS.filter(
      (p) => !currentPlatforms.includes(p),
    );
    const nextPlatform = available.length > 0 ? available[0] : "instagram";

    append({
      platform: nextPlatform,
      username: "",
      followers_count: 0,
      avg_likes: 0,
      avg_comments: 0,
      link: "",
      avg_views: 0,
      engagement_rate: 0,
      performance_screenshot_path: "",
    });
    setExpandedIndex(fields.length);
  };

  const handleFileUpload = async (index: number, file: File) => {
    if (file.size > 5 * 1024 * 1024) {
      toast.error("File terlalu besar. Maksimal 5MB.");
      return;
    }

    try {
      setUploadingIndex(index);
      const res = await uploadService.uploadFile(file, "social-analytics");
      setValue(`social_media.${index}.performance_screenshot_path`, res.path);
      toast.success("Bukti analisis berhasil diunggah");
    } catch (error: any) {
      toast.error(error.message || "Gagal mengunggah file");
    } finally {
      setUploadingIndex(null);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-700">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-[0.2em]">
            <Share2 className="w-4 h-4" />
            Social Reach
          </div>
          <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            Digital <span className="text-primary italic">Presence</span>
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Tell us where you shine and how large your audience is.
          </p>
        </div>
        <Button
          type="button"
          onClick={handleAddNew}
          disabled={isMaxReached}
          className={cn(
            "rounded-2xl h-11 px-6 font-bold transition-all border-none text-white",
            isMaxReached
              ? "bg-slate-200 dark:bg-white/5 text-slate-400 cursor-not-allowed shadow-none"
              : "bg-primary shadow-lg shadow-primary/20 hover:shadow-primary/30 cursor-pointer",
          )}
        >
          <Plus className="w-4 h-4 mr-2" />
          {isMaxReached ? "All Platforms Connected" : "Add New Platform"}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
        {fields.map((field, index) => {
          return (
            <div
              key={field.id}
              className={cn(
                "group relative flex flex-col rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-xl shadow-slate-200/40 dark:shadow-none transition-all duration-300 overflow-hidden",
                expandedIndex === index
                  ? "ring-2 ring-primary/20 border-primary/30"
                  : "hover:border-slate-300 dark:hover:border-white/20",
              )}
            >
              {/* Accordion Header */}
              <div
                onClick={() =>
                  setExpandedIndex(expandedIndex === index ? null : index)
                }
                className={cn(
                  "flex items-center justify-between p-5 cursor-pointer select-none transition-colors",
                  expandedIndex === index
                    ? "bg-slate-50/80 dark:bg-white/5"
                    : "hover:bg-slate-50/50 dark:hover:bg-white/5",
                )}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={cn(
                      "p-2.5 rounded-2xl shadow-lg transition-transform duration-500",
                      PlatformColor(watch(`social_media.${index}.platform`)),
                    )}
                  >
                    <PlatformIcon
                      platform={watch(`social_media.${index}.platform`)}
                      className="w-5 h-5"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">
                      {watch(`social_media.${index}.platform`)}
                    </span>
                    {watch(`social_media.${index}.username`) && (
                      <span className="text-xs font-bold text-primary italic">
                        @{watch(`social_media.${index}.username`)}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {/* Summary Stats (Desktop Only) */}
                  {expandedIndex !== index && (
                    <div className="hidden md:flex items-center gap-2">
                      {watch(`social_media.${index}.followers_count`) > 0 && (
                        <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-slate-100 dark:bg-white/10 text-[10px] font-black uppercase tracking-wider text-slate-500">
                          <Users className="w-3 h-3 text-primary" />
                          {formatNumber(
                            watch(`social_media.${index}.followers_count`),
                          )}
                        </div>
                      )}
                      {watch(`social_media.${index}.avg_likes`) > 0 && (
                        <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-pink-50 dark:bg-pink-500/10 text-[10px] font-black uppercase tracking-wider text-pink-600">
                          <Heart className="w-3 h-3" />
                          {formatNumber(
                            watch(`social_media.${index}.avg_likes`),
                          )}
                        </div>
                      )}
                      {watch(`social_media.${index}.avg_comments`) > 0 && (
                        <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-orange-50 dark:bg-orange-500/10 text-[10px] font-black uppercase tracking-wider text-orange-600">
                          <MessageCircle className="w-3 h-3" />
                          {formatNumber(
                            watch(`social_media.${index}.avg_comments`),
                          )}
                        </div>
                      )}
                      {watch(`social_media.${index}.engagement_rate`) > 0 && (
                        <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 text-[10px] font-black uppercase tracking-wider text-emerald-600 border border-emerald-100 dark:border-emerald-500/20">
                          <TrendingUp className="w-3 h-3" />
                          {watch(`social_media.${index}.engagement_rate`)}%
                        </div>
                      )}
                      {watch(
                        `social_media.${index}.performance_screenshot_path`,
                      ) && (
                        <div className="flex items-center justify-center w-6 h-6 rounded-lg bg-sky-50 dark:bg-sky-500/10 text-sky-600">
                          <FileText className="w-3.5 h-3.5" />
                        </div>
                      )}
                    </div>
                  )}

                  <div className="flex items-center gap-2">
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <button
                          type="button"
                          onClick={(e) => e.stopPropagation()}
                          className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-xl transition-all cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </AlertDialogTrigger>
                      <AlertDialogContent className="rounded-3xl border-slate-100 dark:border-white/5 bg-white dark:bg-slate-900 shadow-2xl">
                        <AlertDialogHeader>
                          <div className="w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-500/10 flex items-center justify-center mb-4">
                            <AlertTriangle className="w-6 h-6 text-rose-500" />
                          </div>
                          <AlertDialogTitle className="text-xl font-black tracking-tight text-slate-900 dark:text-white text-left">
                            Remove Platform?
                          </AlertDialogTitle>
                          <AlertDialogDescription className="text-sm text-slate-500 dark:text-slate-400 text-left">
                            Are you sure you want to remove this profile?
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter className="mt-6 gap-3">
                          <AlertDialogCancel className="h-12 px-6 rounded-2xl border-slate-200 dark:border-white/10 font-bold text-xs uppercase tracking-widest hover:bg-slate-50 dark:hover:bg-white/5 transition-all cursor-pointer">
                            Cancel
                          </AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => remove(index)}
                            className="h-12 px-8 rounded-2xl bg-rose-500 text-white font-black text-xs uppercase tracking-widest shadow-lg shadow-rose-500/20 hover:shadow-rose-500/30 transition-all cursor-pointer border-none"
                          >
                            Yes, Remove
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>

                    <div
                      className={cn(
                        "p-1.5 rounded-lg bg-slate-100 dark:bg-white/10 text-slate-400 transition-transform duration-300",
                        expandedIndex === index && "rotate-180",
                      )}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>

              <AnimatePresence initial={false}>
                {expandedIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="p-6 pt-2 border-t border-slate-100 dark:border-white/5">
                      <div className="relative space-y-6">
                        {/* Row 1: Platform & Username */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <FormField
                            control={control}
                            name={`social_media.${index}.platform`}
                            render={({ field: platformField }) => (
                              <FormItem>
                                <FormLabel className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest pl-1">
                                  Select Platform
                                </FormLabel>
                                <Select
                                  onValueChange={platformField.onChange}
                                  value={platformField.value}
                                >
                                  <FormControl>
                                    <SelectTrigger className="w-full rounded-2xl h-12 bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 transition-all focus:ring-primary/20 cursor-pointer">
                                      <div className="flex items-center gap-3">
                                        <div
                                          className={cn(
                                            "p-1.5 rounded-lg",
                                            PlatformColor(platformField.value),
                                          )}
                                        >
                                          <PlatformIcon
                                            platform={platformField.value}
                                            className="w-3.5 h-3.5"
                                          />
                                        </div>
                                        <SelectValue placeholder="Platform" />
                                      </div>
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent className="rounded-2xl border-slate-200 dark:border-white/10">
                                    {ALL_PLATFORMS.map((p) => {
                                      const isUsed = fields.some(
                                        (f, fIdx) =>
                                          f.platform === p && fIdx !== index,
                                      );
                                      return (
                                        <SelectItem
                                          key={p}
                                          value={p}
                                          disabled={isUsed}
                                          className="cursor-pointer"
                                        >
                                          <div className="flex items-center justify-between w-full gap-2">
                                            <span>{getPlatformLabel(p)}</span>
                                            {isUsed && (
                                              <span className="text-[10px] text-slate-400 font-medium">
                                                (In Use)
                                              </span>
                                            )}
                                          </div>
                                        </SelectItem>
                                      );
                                    })}
                                  </SelectContent>
                                </Select>
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={control}
                            name={`social_media.${index}.username`}
                            render={({ field: nameField }) => (
                              <FormItem>
                                <FormLabel className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest pl-1">
                                  Handle / Username
                                </FormLabel>
                                <FormControl>
                                  <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">
                                      @
                                    </span>
                                    <Input
                                      placeholder="username"
                                      className="rounded-2xl h-12 bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 pl-9 font-medium"
                                      {...nameField}
                                    />
                                  </div>
                                </FormControl>
                              </FormItem>
                            )}
                          />
                        </div>

                        {/* Row 2: Followers & Link */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <FormField
                            control={control}
                            name={`social_media.${index}.followers_count`}
                            render={({ field: followField }) => (
                              <FormItem>
                                <FormLabel className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest pl-1">
                                  Followers Count
                                </FormLabel>
                                <FormControl>
                                  <div className="relative">
                                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                                    <Input
                                      placeholder="e.g. 50.000"
                                      className="rounded-2xl h-12 bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 pl-11 font-medium"
                                      {...followField}
                                      value={formatNumber(followField.value)}
                                      onChange={(e) => {
                                        const raw = parseNumber(e.target.value);
                                        followField.onChange(
                                          raw ? parseInt(raw) : 0,
                                        );
                                      }}
                                    />
                                  </div>
                                </FormControl>
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={control}
                            name={`social_media.${index}.link`}
                            render={({ field: linkField }) => (
                              <FormItem>
                                <FormLabel className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest pl-1">
                                  Direct Profile Link
                                </FormLabel>
                                <FormControl>
                                  <div className="relative">
                                    <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                                    <Input
                                      placeholder="https://..."
                                      className="rounded-2xl h-12 bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 pl-11 text-xs"
                                      {...linkField}
                                    />
                                  </div>
                                </FormControl>
                              </FormItem>
                            )}
                          />
                        </div>

                        {/* Row 3: Avg Likes & Avg Comments */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <FormField
                            control={control}
                            name={`social_media.${index}.avg_likes`}
                            render={({ field: likeField }) => (
                              <FormItem>
                                <FormLabel className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest pl-1">
                                  Monthly Likes (28 days)
                                </FormLabel>
                                <FormControl>
                                  <div className="relative">
                                    <Heart className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                                    <Input
                                      placeholder="e.g. 1.200"
                                      className="rounded-2xl h-12 bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 pl-11 font-medium"
                                      {...likeField}
                                      value={formatNumber(likeField.value)}
                                      onChange={(e) => {
                                        const raw = parseNumber(e.target.value);
                                        likeField.onChange(
                                          raw ? parseInt(raw) : 0,
                                        );
                                      }}
                                    />
                                  </div>
                                </FormControl>
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={control}
                            name={`social_media.${index}.avg_comments`}
                            render={({ field: commentField }) => (
                              <FormItem>
                                <FormLabel className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest pl-1">
                                  Monthly Comments (28 days)
                                </FormLabel>
                                <FormControl>
                                  <div className="relative">
                                    <MessageCircle className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                                    <Input
                                      placeholder="e.g. 85"
                                      className="rounded-2xl h-12 bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 pl-11 font-medium"
                                      {...commentField}
                                      value={formatNumber(commentField.value)}
                                      onChange={(e) => {
                                        const raw = parseNumber(e.target.value);
                                        commentField.onChange(
                                          raw ? parseInt(raw) : 0,
                                        );
                                      }}
                                    />
                                  </div>
                                </FormControl>
                              </FormItem>
                            )}
                          />
                        </div>

                        {/* Performance Screenshot Upload - For All Platforms */}
                        <div className="pt-2 animate-in fade-in zoom-in-95 duration-300">
                          <FormLabel className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest pl-1 mb-2 block">
                            Unggah SS Analisis Performa (28 Hari Terakhir)
                          </FormLabel>
                          <div
                            onClick={() => {
                              const input = document.getElementById(
                                `gmv-upload-${index}`,
                              ) as HTMLInputElement;
                              input?.click();
                            }}
                            className={cn(
                              "relative flex items-center gap-4 p-4 rounded-2xl border-2 border-dashed transition-all cursor-pointer group",
                              watch(
                                `social_media.${index}.performance_screenshot_path`,
                              )
                                ? "bg-emerald-50/30 border-emerald-200 dark:bg-emerald-500/5 dark:border-emerald-500/20"
                                : "bg-slate-50/50 border-slate-200 dark:bg-white/5 dark:border-white/10 hover:border-primary/50 hover:bg-primary/5",
                            )}
                          >
                            <input
                              id={`gmv-upload-${index}`}
                              type="file"
                              className="hidden"
                              accept="image/*"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) handleFileUpload(index, file);
                              }}
                            />

                            {uploadingIndex === index ? (
                              <div className="flex items-center gap-3 text-sm text-slate-500 font-medium">
                                <Loader2 className="w-5 h-5 animate-spin text-primary" />
                                Sedang mengunggah...
                              </div>
                            ) : watch(
                                `social_media.${index}.performance_screenshot_path`,
                              ) ? (
                              <div className="flex items-center justify-between w-full font-sans">
                                <div className="flex items-center gap-3">
                                  <div
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setPreviewImage(
                                        getImageUrl(
                                          watch(
                                            `social_media.${index}.performance_screenshot_path`,
                                          ),
                                        ),
                                      );
                                    }}
                                    className="w-12 h-12 rounded-xl border border-slate-200 dark:border-white/10 overflow-hidden bg-slate-100 flex-shrink-0 group/preview relative cursor-zoom-in"
                                  >
                                    {getImageUrl(
                                      watch(
                                        `social_media.${index}.performance_screenshot_path`,
                                      ),
                                    ) && (
                                      <img
                                        src={
                                          getImageUrl(
                                            watch(
                                              `social_media.${index}.performance_screenshot_path`,
                                            ),
                                          ) as string
                                        }
                                        alt="Preview"
                                        className="w-full h-full object-cover transition-transform group-hover/preview:scale-110"
                                      />
                                    )}
                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover/preview:opacity-100 transition-opacity cursor-pointer">
                                      <Eye className="w-4 h-4 text-white" />
                                    </div>
                                  </div>
                                  <div className="flex flex-col">
                                    <span className="text-[11px] font-bold text-slate-700 dark:text-slate-200">
                                      Bukti Analisis Berhasil Diunggah
                                    </span>
                                    <span className="text-[10px] text-slate-400">
                                      Klik gambar untuk memperbesar
                                    </span>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setPreviewImage(
                                        getImageUrl(
                                          watch(
                                            `social_media.${index}.performance_screenshot_path`,
                                          ),
                                        ),
                                      );
                                    }}
                                    className="p-1.5 bg-slate-100 dark:bg-white/10 text-slate-500 rounded-lg hover:bg-primary hover:text-white transition-colors cursor-pointer"
                                  >
                                    <Eye className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setValue(
                                        `social_media.${index}.performance_screenshot_path`,
                                        "",
                                      );
                                    }}
                                    className="p-1.5 bg-rose-50 text-rose-500 rounded-lg hover:bg-rose-500 hover:text-white transition-colors cursor-pointer"
                                  >
                                    <X className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-white/10 flex items-center justify-center text-slate-400 group-hover:bg-primary group-hover:text-white transition-colors">
                                  <Upload className="w-5 h-5" />
                                </div>
                                <div className="flex flex-col text-left">
                                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                                    Pilih atau tarik gambar ke sini
                                  </span>
                                  <span className="text-[10px] text-slate-400">
                                    Screenshot dashboard statistik profil Anda
                                  </span>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Stats Footer */}
                        <div className="p-4 rounded-3xl bg-slate-50 dark:bg-white/5 grid grid-cols-2 gap-4 border border-slate-100 dark:border-white/5 mt-2">
                          <FormField
                            control={control}
                            name={`social_media.${index}.avg_views`}
                            render={({ field: viewField }) => (
                              <FormItem>
                                <FormLabel className="text-[9px] font-black text-slate-500 uppercase tracking-tighter flex items-center gap-1.5 mb-1.5 pl-1">
                                  Monthly Views (28 days)
                                </FormLabel>
                                <FormControl>
                                  <div className="relative">
                                    <Eye className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-3 h-3" />
                                    <Input
                                      placeholder="0"
                                      className="h-9 rounded-xl bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 text-sm font-bold pl-8"
                                      {...viewField}
                                      value={formatNumber(viewField.value)}
                                      onChange={(e) => {
                                        const raw = parseNumber(e.target.value);
                                        viewField.onChange(
                                          raw ? parseInt(raw) : 0,
                                        );
                                      }}
                                    />
                                  </div>
                                </FormControl>
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={control}
                            name={`social_media.${index}.engagement_rate`}
                            render={({ field: engField }) => (
                              <FormItem>
                                <FormLabel className="text-[9px] font-black text-slate-500 uppercase tracking-tighter flex items-center gap-1.5 mb-1.5">
                                  <TrendingUp className="w-3 h-3 text-emerald-500" />
                                  Engagement (%)
                                </FormLabel>
                                <FormControl>
                                  <div className="relative">
                                    <Input
                                      placeholder="0.00"
                                      className="h-9 rounded-xl bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 text-sm font-bold pr-8"
                                      {...engField}
                                      onChange={(e) => {
                                        const val = parseDecimal(
                                          e.target.value,
                                        );
                                        engField.onChange(val);
                                      }}
                                    />
                                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400">
                                      %
                                    </span>
                                  </div>
                                </FormControl>
                              </FormItem>
                            )}
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {fields.length === 0 && (
        <div className="flex flex-col items-center justify-center p-16 border-2 border-dashed border-slate-200 dark:border-white/10 rounded-[3rem] gap-6 bg-slate-50/30">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full" />
            <div className="relative p-6 rounded-full bg-white dark:bg-white/5 shadow-xl">
              <Share2 className="w-12 h-12 text-primary animate-pulse" />
            </div>
            <div className="absolute -bottom-2 -right-2 p-2 bg-emerald-500 text-white rounded-full shadow-lg border-2 border-white">
              <Plus className="w-4 h-4" />
            </div>
          </div>
          <div className="text-center space-y-2">
            <h4 className="text-lg font-black text-slate-900 dark:text-white uppercase tracking-widest">
              Digital Scoreboard Empty
            </h4>
            <p className="max-w-[300px] text-sm text-slate-500 dark:text-slate-400">
              Your social stats help agencies find the perfect match for their
              campaigns. Let's add your first platform!
            </p>
          </div>
          <Button
            type="button"
            onClick={handleAddNew}
            className="rounded-2xl px-10 h-14 font-black shadow-xl shadow-primary/20 hover:shadow-primary/30 transition-all border-none bg-primary text-white text-base hover:scale-105"
          >
            Connect My First Platform
          </Button>
        </div>
      )}
      <Dialog
        open={!!previewImage}
        onOpenChange={(open) => !open && setPreviewImage(null)}
      >
        <DialogContent className="max-w-4xl p-0 overflow-hidden bg-transparent border-none shadow-none focus-visible:ring-0">
          <DialogHeader className="sr-only">
            <DialogTitle>Image Preview</DialogTitle>
          </DialogHeader>
          <div className="relative w-full h-full flex items-center justify-center p-4">
            {previewImage && (
              <img
                src={previewImage}
                alt="Performance Preview"
                className="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-2xl animate-in zoom-in-95 duration-300"
              />
            )}
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute top-8 right-8 p-2 bg-white/10 hover:bg-white/20 backdrop-blur-xl text-white rounded-full transition-all"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};
