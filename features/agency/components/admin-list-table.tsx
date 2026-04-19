"use client";

import * as React from "react";
import { Users, Loader2, AlertCircle, AlertTriangle, Plus } from "lucide-react";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  SortingState,
  ColumnFiltersState,
  VisibilityState,
} from "@tanstack/react-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getAdminColumns } from "./admin-columns";
import { agencyService } from "@/services/agency-service";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { User } from "@/types";
import { AdminFormContent } from "./admin-form-dialog";

interface AdminListTableProps {
  admins: User[] | undefined;
  isLoading: boolean;
  error: any;
  title?: string;
}

export const AdminListTable = ({
  admins,
  isLoading,
  error,
  title = "Management Admin",
}: AdminListTableProps) => {
  const queryClient = useQueryClient();
  const [sorting, setSorting] = React.useState<SortingState>([
    { id: "username", desc: false },
  ]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    [],
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});
  const [searchQuery, setSearchQuery] = React.useState<string>("");

  // CRUD Dialog States
  const [isFormOpen, setIsFormOpen] = React.useState(false);
  const [editingAdmin, setEditingAdmin] = React.useState<User | null>(null);

  // Delete confirmation state
  const [deleteDialogOpen, setDeleteDialogOpen] = React.useState(false);
  const [deletingAdmin, setDeletingAdmin] = React.useState<{
    id: number;
    name: string;
  } | null>(null);
  const [deleteLoading, setDeleteLoading] = React.useState(false);

  const handleEditRequest = React.useCallback((admin: User) => {
    setEditingAdmin(admin);
    setIsFormOpen(true);
  }, []);

  const handleDeleteRequest = React.useCallback(
    (adminId: number, adminName: string) => {
      setDeletingAdmin({ id: adminId, name: adminName });
      setDeleteDialogOpen(true);
    },
    [],
  );

  const handleDeleteConfirm = async () => {
    if (!deletingAdmin) return;
    try {
      setDeleteLoading(true);
      await agencyService.deletePic(deletingAdmin.id);
      toast.success("Admin successfully removed");
      queryClient.invalidateQueries({ queryKey: ["agency-pics"] });
    } catch (error: any) {
      toast.error(error.message || "Failed to remove admin");
    } finally {
      setDeleteLoading(false);
      setDeleteDialogOpen(false);
      setDeletingAdmin(null);
    }
  };

  const columns = React.useMemo(
    () =>
      getAdminColumns({
        onEdit: handleEditRequest,
        onDelete: handleDeleteRequest,
      }),
    [handleDeleteRequest, handleEditRequest],
  );

  const table = useReactTable({
    data: admins || [],
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
    initialState: {
      pagination: {
        pageSize: 10,
      },
    },
  });

  React.useEffect(() => {
    table.getColumn("username")?.setFilterValue(searchQuery);
  }, [searchQuery, table]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
        <p className="text-slate-500 font-bold animate-pulse text-sm tracking-widest">
          Loading admins...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 text-center bg-rose-50 rounded-[32px] border border-rose-100 dark:bg-rose-500/5 dark:border-rose-500/20">
        <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-4" />
        <h3 className="text-lg font-bold text-rose-900 dark:text-rose-100 mb-2">
          Failed to load data
        </h3>
        <p className="text-rose-600 dark:text-rose-400 text-sm mb-6">
          {(error as Error).message}
        </p>
        <Button
          onClick={() => window.location.reload()}
          variant="outline"
          className="rounded-xl border-rose-200 text-rose-600 hover:bg-rose-100"
        >
          Try Again
        </Button>
      </div>
    );
  }

  // If form is open, show inline form instead of the table
  if (isFormOpen) {
    return (
      <AdminFormContent
        onClose={() => {
          setIsFormOpen(false);
          setEditingAdmin(null);
        }}
        initialData={editingAdmin}
      />
    );
  }

  return (
    <>
      <div className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl shadow-sm overflow-hidden p-1">
        {/* Header */}
        <div className="p-4 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-1 tracking-tighter">
              {title}
            </h1>
            <p className="text-slate-500 dark:text-slate-400 font-medium text-sm">
              Manage staff accounts that can manage your agency's jobs and
              talents.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative w-full sm:w-64">
              <Input
                placeholder="Search admins..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-10 rounded-xl border-slate-200 bg-slate-50/50 focus:bg-white transition-all pl-10"
              />
              <Users className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
            <Button
              onClick={() => {
                setEditingAdmin(null);
                setIsFormOpen(true);
              }}
              className="h-10 px-4 rounded-xl bg-primary text-white font-bold text-xs uppercase tracking-widest flex items-center gap-2 shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all w-full sm:w-auto cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Add Admin
            </Button>
          </div>
        </div>

        <Table>
          <TableHeader className="bg-slate-50/50 dark:bg-white/5">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow
                key={headerGroup.id}
                className="hover:bg-transparent border-slate-100 dark:border-white/5"
              >
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className="h-10 text-slate-500 dark:text-slate-400 font-bold text-[11px] uppercase tracking-widest"
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() ? "selected" : undefined}
                  className="border-slate-50 dark:border-white/5 hover:bg-slate-50/50 dark:hover:bg-white/10 transition-colors group"
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className="py-3 px-4">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-48 text-center"
                >
                  <div className="flex flex-col items-center justify-center gap-3">
                    <div className="w-16 h-16 rounded-full bg-slate-50 dark:bg-white/5 flex items-center justify-center">
                      <Users className="w-8 h-8 text-slate-200 dark:text-white/10" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-slate-600 dark:text-slate-300">
                        No admins found.
                      </p>
                      <p className="text-[11px] text-slate-400">
                        Try a different search query or add a new admin.
                      </p>
                    </div>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        <div className="p-4 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-0">
          <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-start">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-3 py-1 bg-slate-50 dark:bg-white/5 rounded-lg border border-slate-100 dark:border-white/5">
              Total: {table.getFilteredRowModel().rows.length} Admins
            </span>

            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-slate-500 hidden sm:block">
                Per Page
              </span>
              <Select
                value={`${table.getState().pagination.pageSize}`}
                onValueChange={(value) => {
                  table.setPageSize(Number(value));
                }}
              >
                <SelectTrigger className="h-8 w-[70px] text-[11px] font-bold border-slate-200 dark:border-white/10 dark:text-white rounded-lg">
                  <SelectValue
                    placeholder={table.getState().pagination.pageSize}
                  />
                </SelectTrigger>
                <SelectContent
                  side="top"
                  className="bg-white dark:bg-[#12121a] border-slate-200 dark:border-white/10"
                >
                  {[10, 20, 30, 40, 50].map((pageSize) => (
                    <SelectItem
                      key={pageSize}
                      value={`${pageSize}`}
                      className="text-[11px] font-bold"
                    >
                      {pageSize}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
            <div className="text-[10px] font-bold dark:text-slate-500 mr-2 uppercase tracking-widest">
              Page {table.getState().pagination.pageIndex + 1}{" "}
              {table.getPageCount() || 1}
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
                className="h-8 rounded-lg text-[11px] font-bold border-slate-200 dark:border-white/10 dark:text-white px-4 hover:bg-slate-50 transition-all"
              >
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
                className="h-8 rounded-lg text-[11px] font-bold border-slate-200 dark:border-white/10 dark:text-white px-4 hover:bg-slate-50 transition-all"
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent className="rounded-3xl border-slate-100 dark:border-white/5 bg-white dark:bg-slate-900 shadow-2xl">
          <AlertDialogHeader>
            <div className="w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-500/10 flex items-center justify-center mb-4">
              <AlertTriangle className="w-6 h-6 text-rose-500" />
            </div>
            <AlertDialogTitle className="text-xl font-black tracking-tight text-slate-900 dark:text-white text-left">
              Remove Admin?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-sm text-slate-500 dark:text-slate-400 text-left">
              Are you sure you want to remove admin{" "}
              <span className="font-bold text-slate-700 dark:text-slate-300">
                {deletingAdmin?.name}
              </span>
              ? This action will permanently delete the account and revoking
              their access to the system.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-6 gap-3">
            <AlertDialogCancel
              disabled={deleteLoading}
              className="h-12 px-6 rounded-2xl border-slate-200 dark:border-white/10 font-bold text-xs uppercase tracking-widest hover:bg-slate-50 dark:hover:bg-white/5 transition-all cursor-pointer"
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={(e) => {
                e.preventDefault();
                handleDeleteConfirm();
              }}
              disabled={deleteLoading}
              className="h-12 px-8 rounded-2xl bg-rose-500 text-white font-black text-xs uppercase tracking-widest shadow-lg shadow-rose-500/20 hover:shadow-rose-500/30 transition-all cursor-pointer border-none"
            >
              {deleteLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              Yes, Remove
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};
