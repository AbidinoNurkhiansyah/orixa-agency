"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { User } from "@/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { format } from "date-fns";
import { id } from "date-fns/locale";

interface AdminColumnsOptions {
  onEdit?: (admin: User) => void;
  onDelete?: (adminId: number, adminName: string) => void;
}

export const getAdminColumns = (
  options?: AdminColumnsOptions,
): ColumnDef<User>[] => [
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
    header: "Full Name",
    cell: ({ row }) => {
      const admin = row.original;
      const initials = (admin.username || "??").substring(0, 2).toUpperCase();
      const avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${admin.username}`;

      return (
        <div className="flex items-center gap-3">
          <Avatar className="h-9 w-9 border-2 border-slate-100 dark:border-white/10">
            <AvatarImage src={avatarUrl} />
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col text-left">
            <span className="font-bold text-slate-900 dark:text-white text-sm tracking-tight capitalize">
              {admin.username}
            </span>
            <span className="text-[11px] text-slate-500 font-medium">
              {admin.email}
            </span>
          </div>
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
        <div className="text-center">
          <Badge
            className={`rounded-lg font-bold text-[10px] uppercase tracking-widest py-1 px-3 ${
              status === "ACTIVE"
                ? "bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20"
                : "bg-rose-50 text-rose-600 border-rose-100 hover:bg-rose-100 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20"
            }`}
          >
            {status}
          </Badge>
        </div>
      );
    },
  },
  {
    accessorKey: "whatsapp",
    header: () => <span className="block text-center">WhatsApp</span>,
    cell: ({ row }) => {
      const whatsapp = row.getValue("whatsapp") as string;
      if (!whatsapp) return <div className="text-center font-bold text-slate-300 text-[11px]">-</div>;
      
      const formatted = whatsapp.replace(/(\d{4})(?=\d)/g, "$1-");
      
      return (
        <div className="text-center">
          <span className="text-[11px] font-bold text-slate-500 tracking-wider">
            {formatted}
          </span>
        </div>
      );
    },
  },
  {
    id: "actions",
    header: () => <span className="block text-center">Actions</span>,
    cell: ({ row }) => {
      const admin = row.original;
      const adminId = admin.user_id;
      const adminName = admin.username || "this admin";
      return (
        <div
          className="flex items-center justify-center gap-2"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => options?.onEdit?.(admin)}
            className="text-xs font-bold text-primary hover:text-primary/80 bg-primary/10 hover:bg-primary/20 transition-colors px-3 py-1.5 rounded-lg inline-flex items-center cursor-pointer"
          >
            Edit
          </button>
          <button
            onClick={() => options?.onDelete?.(adminId, adminName)}
            className="text-xs font-bold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 transition-colors px-3 py-1.5 rounded-lg inline-flex items-center cursor-pointer"
          >
            Delete
          </button>
        </div>
      );
    },
  },
];
