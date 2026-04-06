"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { TalentUser } from "@/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import Link from "next/link";

interface TalentColumnsOptions {
  onDelete?: (talentId: number, talentName: string) => void;
}

export const getTalentColumns = (
  options?: TalentColumnsOptions,
): ColumnDef<TalentUser>[] => [
  {
    id: "no",
    header: "No",
    cell: ({ row, table }) => {
      const pageIndex = table.getState().pagination.pageIndex;
      const pageSize = table.getState().pagination.pageSize;
      return (
        <span className="text-[11px] font-bold text-slate-400">
          {pageIndex * pageSize + row.index + 1}
        </span>
      );
    },
  },
  {
    accessorKey: "username",
    header: () => <span className="block text-center">Talent</span>,
    cell: ({ row }) => {
      const talent = row.original;
      const initials = (talent.username || "??").substring(0, 2).toUpperCase();
      let avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${talent.username}`;

      if (talent.talentProfile?.profile_photo_path) {
        if (talent.talentProfile.profile_photo_path.startsWith("http")) {
          avatarUrl = talent.talentProfile.profile_photo_path;
        } else {
          const storageUrl =
            process.env.NEXT_PUBLIC_API_URL?.replace("/api", "/storage") ||
            "http://127.0.0.1:8000/storage";
          avatarUrl = `${storageUrl}/${talent.talentProfile.profile_photo_path}`;
        }
      }

      return (
        <div className="flex items-center gap-3">
          <Avatar className="h-9 w-9 border-2 border-slate-100 dark:border-white/10">
            <AvatarImage src={avatarUrl} />
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="font-bold text-slate-900 dark:text-white text-sm tracking-tight capitalize">
              {talent.username}
            </span>
            <span className="text-[11px] text-slate-500 font-medium">
              {talent.email}
            </span>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "talentProfile.platform",
    header: "Platform",
    cell: ({ row }) => {
      const socialMedia = row.original.talentProfile?.social_media;
      const platforms = socialMedia?.length
        ? socialMedia.map((s) => s.platform)
        : [row.original.talentProfile?.platform].filter(Boolean);

      if (!platforms.length) return <span className="text-slate-400">-</span>;

      return (
        <div className="flex flex-wrap items-center gap-1">
          {platforms.map((p) => (
            <Badge
              key={p}
              variant="outline"
              className="rounded-lg font-bold text-[10px] uppercase tracking-wider py-0.5 px-2 bg-slate-50 border-slate-200 text-slate-600 dark:bg-white/5 dark:border-white/10 dark:text-slate-400"
            >
              {p}
            </Badge>
          ))}
        </div>
      );
    },
  },
  {
    accessorKey: "talentProfile.niche",
    header: "Niche",
    cell: ({ row }) => {
      const raw = row.original.talentProfile?.niche;
      if (!raw) return <span className="text-slate-400">-</span>;

      const niches = raw
        .replace(/[\[\]"]/g, "")
        .split(",")
        .map((n) => n.trim())
        .filter(Boolean);

      return (
        <div className="flex flex-wrap items-center gap-1">
          {niches.map((n) => (
            <Badge
              key={n}
              variant="outline"
              className="rounded-lg font-bold text-[10px] uppercase tracking-wider py-0.5 px-2 bg-slate-50 border-slate-200 text-slate-600 dark:bg-white/5 dark:border-white/10 dark:text-slate-400"
            >
              {n}
            </Badge>
          ))}
        </div>
      );
    },
  },

  {
    accessorKey: "status",
    header: () => <span className="block text-center">Status</span>,
    cell: ({ row }) => {
      const status = row.getValue("status") as string;
      return (
        <Badge
          className={`rounded-lg font-bold text-[10px] uppercase tracking-widest py-1 px-3 ${
            status === "ACTIVE"
              ? "bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20"
              : "bg-slate-100 text-slate-600 border-slate-200 dark:bg-white/5 dark:text-slate-400 dark:border-white/10"
          }`}
        >
          {status}
        </Badge>
      );
    },
  },
  {
    accessorKey: "created_at",
    header: () => <span className="block text-center">Assigned Date</span>,
    cell: ({ row }) => {
      const date = new Date(row.getValue("created_at"));
      return (
        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-tighter">
          {format(date, "dd MMM yyyy", { locale: id })}
        </span>
      );
    },
  },
  {
    id: "actions",
    header: () => <span className="block text-center">Actions</span>,
    cell: ({ row }) => {
      const talentId = row.original.user_id;
      const talentName = row.original.username || "this talent";
      return (
        <div
          className="flex items-center justify-center gap-2"
          onClick={(e) => e.stopPropagation()}
        >
          <Link
            href={`/agency/management-talent/${talentId}/edit`}
            className="text-xs font-bold text-primary hover:text-primary/80 bg-primary/10 hover:bg-primary/20 transition-colors px-3 py-1.5 rounded-lg inline-flex items-center"
          >
            Edit
          </Link>
          <button
            onClick={() => options?.onDelete?.(talentId, talentName)}
            className="text-xs font-bold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 transition-colors px-3 py-1.5 rounded-lg inline-flex items-center cursor-pointer"
          >
            Delete
          </button>
        </div>
      );
    },
  },
];
