import {
  Instagram,
  Youtube,
  Twitter,
  Facebook,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";

export const PlatformIcon = ({
  platform,
  className,
}: {
  platform: string;
  className?: string;
}) => {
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
      return <span className={cn("font-black text-[9px]", className)}>TT</span>;
    default:
      return <ExternalLink className={className} />;
  }
};

export const platformBg = (platform: string) => {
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

export const platformLabel = (platform: string) => {
  if (platform === "tiktok") return "TikTok";
  if (platform === "x") return "X (Twitter)";
  return platform.charAt(0).toUpperCase() + platform.slice(1);
};
