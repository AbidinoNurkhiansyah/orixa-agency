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
} from "lucide-react";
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
    default:
      return "bg-primary text-white";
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

export const StepSocial = () => {
  const { control } = useFormContext<TalentFormValues>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "social_media",
  });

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
          onClick={() =>
            append({
              platform: "instagram",
              username: "",
              followers_count: 0,
              link: "",
              avg_views: 0,
              engagement_rate: 0,
            })
          }
          className="rounded-2xl h-11 px-6 font-bold shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all border-none bg-primary text-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add New Platform
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {fields.map((field, index) => (
          <div
            key={field.id}
            className={cn(
              "group relative flex flex-col p-6 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-xl shadow-slate-200/50 dark:shadow-none hover:border-primary/50 transition-all duration-300 overflow-hidden",
              fields.length === 1 && "lg:col-span-2",
            )}
          >
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[2rem] -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-500" />

            {/* Remove Button */}
            <button
              type="button"
              onClick={() => remove(index)}
              className="absolute top-4 right-4 p-2 bg-rose-50 dark:bg-rose-500/10 text-rose-500 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-rose-500 hover:text-white z-10 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>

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
                        defaultValue={platformField.value}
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
                          <SelectItem
                            value="instagram"
                            className="cursor-pointer"
                          >
                            Instagram
                          </SelectItem>
                          <SelectItem value="tiktok" className="cursor-pointer">
                            TikTok
                          </SelectItem>
                          <SelectItem
                            value="youtube"
                            className="cursor-pointer"
                          >
                            YouTube
                          </SelectItem>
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
                              followField.onChange(raw ? parseInt(raw) : 0);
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

              {/* Stats Footer */}
              <div className="p-4 rounded-3xl bg-slate-50 dark:bg-white/5 grid grid-cols-2 gap-4 border border-slate-100 dark:border-white/5 mt-2">
                <FormField
                  control={control}
                  name={`social_media.${index}.avg_views`}
                  render={({ field: viewField }) => (
                    <FormItem>
                      <FormLabel className="text-[9px] font-black text-slate-500 uppercase tracking-tighter flex items-center gap-1.5 mb-1.5 pl-1">
                        Avg. Views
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
                              viewField.onChange(raw ? parseInt(raw) : 0);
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
                              const val = parseDecimal(e.target.value);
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
        ))}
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
            onClick={() =>
              append({
                platform: "instagram",
                username: "",
                followers_count: 0,
                link: "",
                avg_views: 0,
                engagement_rate: 0,
              })
            }
            className="rounded-2xl px-10 h-14 font-black shadow-xl shadow-primary/20 hover:shadow-primary/30 transition-all border-none bg-primary text-white text-base hover:scale-105"
          >
            Connect My First Platform
          </Button>
        </div>
      )}
    </div>
  );
};
