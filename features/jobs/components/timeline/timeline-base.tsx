"use client";

import { useState } from "react";
import { JobTimeline } from "@/types";
import { cn } from "@/lib/utils";
import {
  CheckCircle2,
  Clock,
  AlertCircle,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Settings2,
  Loader2,
  Sparkles,
  Info,
  GripVertical,
  Pencil,
  X,
  Save,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { id as idLocale } from "date-fns/locale";
import { TimelineFormModal } from "./timeline-form-modal";
import { timelineService } from "@/services/timeline-service";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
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
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useEffect } from "react";

interface TimelineBaseProps {
  items: JobTimeline[];
  role: "ADMIN" | "TALENT" | "AGENCY" | "PIC";
  onUpdateStatus?: (taskId: number, newStatus: JobTimeline["status"]) => void;
  jobId: number;
  isAgencyJob?: boolean;
}

function StatusNode({
  status,
  index,
  isActive,
  size = "md",
}: {
  status: string;
  index: number;
  isActive: boolean;
  size?: "sm" | "md";
}) {
  const isDone = status === "DONE";
  const isRevision = status === "REVISION";
  const s = size === "sm" ? "w-7 h-7" : "w-8 h-8";
  const iconSize = size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4";

  return (
    <div
      className={cn(
        s,
        "rounded-full flex items-center justify-center transition-all duration-300 border-2 shrink-0 relative z-10",
        isDone
          ? "bg-emerald-500 border-emerald-500 text-white"
          : isRevision
            ? "bg-amber-500 border-amber-500 text-white"
            : isActive
              ? "bg-primary border-primary text-white scale-110 ring-4 ring-primary/15"
              : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-600",
      )}
    >
      {isDone ? (
        <CheckCircle2 className={iconSize} />
      ) : isRevision ? (
        <AlertCircle className={iconSize} />
      ) : (
        <span
          className={cn(
            "text-[11px] font-bold",
            isActive ? "text-white" : "text-slate-400",
          )}
        >
          {index + 1}
        </span>
      )}
    </div>
  );
}

function SortableTask({
  item,
  index,
  total,
  canManage,
}: {
  item: JobTimeline;
  index: number;
  total: number;
  canManage: boolean;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.job_timeline_id.toString() });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : "auto",
  };

  const isDone = item.status === "DONE";

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "relative flex items-center gap-4 p-4 rounded-xl border transition-all duration-200",
        isDragging
          ? "bg-slate-50 dark:bg-white/10 border-primary shadow-xl opacity-80"
          : "bg-white dark:bg-white/[0.02] border-slate-100 dark:border-white/5",
      )}
    >
      <div
        {...attributes}
        {...listeners}
        className="cursor-grab active:cursor-grabbing p-1 -ml-1 text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300"
      >
        <GripVertical className="w-5 h-5" />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-bold text-slate-400 tabular-nums">
            {index + 1}/{total}
          </span>
          <p className="text-sm font-semibold truncate text-slate-800 dark:text-white">
            {item.title}
          </p>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
          {item.description}
        </p>
      </div>

      <div className="flex items-center gap-2">
        <Badge
          className={cn(
            "text-[9px] font-semibold uppercase px-2 py-0 h-5 rounded-md",
            isDone
              ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400"
              : "bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-400",
          )}
        >
          {item.status}
        </Badge>
      </div>
    </div>
  );
}

export function TimelineBase({
  items,
  role,
  onUpdateStatus,
  jobId,
  isAgencyJob,
}: TimelineBaseProps) {
  const [isEditMode, setIsEditMode] = useState(false);
  const [localItems, setLocalItems] = useState<JobTimeline[]>(items);

  useEffect(() => {
    if (!isEditMode) {
      setLocalItems(items);
    }
  }, [items, isEditMode]);

  const firstPendingIndex = items.findIndex((t) => t.status !== "DONE");
  const [selectedIndex, setSelectedIndex] = useState(
    firstPendingIndex >= 0 ? firstPendingIndex : Math.max(0, items.length - 1),
  );
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTaskToEdit, setSelectedTaskToEdit] =
    useState<JobTimeline | null>(null);

  const queryClient = useQueryClient();
  const isAgencyOrPic = role === "AGENCY" || role === "PIC";

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const reorderMutation = useMutation({
    mutationFn: (orders: { job_timeline_id: number; sort_order: number }[]) =>
      timelineService.reorder(jobId, orders, isAgencyOrPic),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["client-job"] });
      await queryClient.invalidateQueries({ queryKey: ["admin-job"] });
      await queryClient.invalidateQueries({ queryKey: ["agency-job"] });
      await queryClient.invalidateQueries({ queryKey: ["talent-job"] });
      
      toast.success("Urutan timeline berhasil disimpan!");
      setIsEditMode(false);
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Gagal menyimpan urutan.");
    },
  });

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setLocalItems((items) => {
        const oldIndex = items.findIndex(
          (i) => i.job_timeline_id.toString() === active.id,
        );
        const newIndex = items.findIndex(
          (i) => i.job_timeline_id.toString() === over.id,
        );
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const saveOrder = () => {
    const orders = localItems.map((item, index) => ({
      job_timeline_id: item.job_timeline_id,
      sort_order: index,
    }));
    reorderMutation.mutate(orders);
  };

  const generateTemplateMutation = useMutation({
    mutationFn: () => timelineService.generateTemplate(jobId, isAgencyOrPic),
    onSuccess: () => {
      toast.success("Template timeline berhasil di-generate!");
      queryClient.invalidateQueries({ queryKey: ["client-job"] });
      queryClient.invalidateQueries({ queryKey: ["admin-job"] });
      queryClient.invalidateQueries({ queryKey: ["agency-job"] });
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Gagal generate template.");
    },
  });

  // Smooth transition handler for switching tasks
  const handleSelect = (index: number) => {
    if (index === selectedIndex) {
      setSelectedIndex(-1); // toggle close on mobile
      return;
    }
    setIsTransitioning(true);
    setTimeout(() => {
      setSelectedIndex(index);
      setTimeout(() => setIsTransitioning(false), 50);
    }, 150);
  };

  // Navigation handler (prev/next) with animation
  const handleNav = (direction: "prev" | "next") => {
    const next = direction === "prev" ? selectedIndex - 1 : selectedIndex + 1;
    if (next < 0 || next >= items.length) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setSelectedIndex(next);
      setTimeout(() => setIsTransitioning(false), 50);
    }, 150);
  };

  const canManageTimeline = isAgencyJob ? isAgencyOrPic : role === "ADMIN";
  const canMarkDone = canManageTimeline;



  const selected = selectedIndex >= 0 ? items[selectedIndex] : null;
  const isDone = selected?.status === "DONE";
  const isRevision = selected?.status === "REVISION";

  // Shared detail content
  const DetailContent = ({
    item,
    index,
  }: {
    item: JobTimeline;
    index: number;
  }) => {
    const done = item.status === "DONE";
    const revision = item.status === "REVISION";
    
    // Check if any previous task is not DONE
    const hasIncompletePredecessors = items
      .slice(0, index)
      .some((t) => t.status !== "DONE");

    return (
      <div className="space-y-3">
        {hasIncompletePredecessors && !done && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-amber-50 dark:bg-amber-500/5 border border-amber-200 dark:border-amber-500/20 mb-1">
            <Info className="w-4 h-4 text-amber-500 shrink-0" />
            <p className="text-[11px] font-medium text-amber-700 dark:text-amber-400 leading-tight">
              Task ini belum dapat diselesaikan karena ada task sebelumnya yang masih pending.
            </p>
          </div>
        )}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-bold text-slate-400 tabular-nums">
            {index + 1}/{items.length}
          </span>
          <Badge
            variant="outline"
            className={cn(
              "text-[9px] font-semibold uppercase tracking-wider px-2 py-0 h-5 rounded-md",
              item.assigned_role === "ADMIN"
                ? "text-purple-500 border-purple-200 dark:border-purple-500/20"
                : "text-blue-500 border-blue-200 dark:border-blue-500/20",
            )}
          >
            {item.assigned_role}
          </Badge>
          {revision && (
            <Badge className="text-[9px] font-semibold uppercase px-2 py-0 h-5 rounded-md bg-amber-100 text-amber-600 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20">
              Perlu Revisi
            </Badge>
          )}
          {done && (
            <Badge className="text-[9px] font-semibold uppercase px-2 py-0 h-5 rounded-md bg-emerald-100 text-emerald-600 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20">
              Selesai
            </Badge>
          )}
        </div>
        <p
          className={cn(
            "text-sm leading-relaxed",
            done
              ? "text-emerald-600/60 dark:text-emerald-400/50"
              : "text-slate-500 dark:text-slate-400",
          )}
        >
          {item.description}
        </p>
        <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
          <Calendar className="w-3.5 h-3.5" />
          {item.due_date
            ? format(new Date(item.due_date), "d MMM yyyy", {
                locale: idLocale,
              })
            : "Tanpa deadline"}
        </div>
        {/* Tombol Edit - hanya untuk pembuat timeline */}
        {canManageTimeline && !done && (
          <div className="flex items-center gap-2 pt-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                setSelectedTaskToEdit(item);
                setModalOpen(true);
              }}
              className="h-8 w-8 rounded-lg cursor-pointer"
            >
              <Settings2 className="w-4 h-4 text-slate-400" />
            </Button>
          </div>
        )}
        {/* Tombol Tandai Selesai - hanya AGENCY/PIC */}
        {canMarkDone && !done && (
          <div className="flex items-center gap-2 pt-1">
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  size="sm"
                  disabled={hasIncompletePredecessors}
                  className={cn(
                    "h-8 rounded-lg text-white text-[11px] font-semibold px-3 cursor-pointer",
                    hasIncompletePredecessors
                      ? "bg-slate-300 dark:bg-white/10 text-slate-500 dark:text-slate-400"
                      : "bg-emerald-500 hover:bg-emerald-600"
                  )}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                  Tandai Selesai
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Konfirmasi Tandai Selesai</AlertDialogTitle>
                  <AlertDialogDescription>
                    Apakah Anda yakin ingin menandai task{" "}
                    <strong>&quot;{item.title}&quot;</strong> sebagai selesai?
                    Tindakan ini akan mengubah status task.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel className="cursor-pointer bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900 dark:bg-transparent dark:border-slate-700 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white transition-colors">
                    Batal
                  </AlertDialogCancel>
                  <AlertDialogAction
                    onClick={() =>
                      onUpdateStatus?.(item.job_timeline_id, "DONE")
                    }
                    className="cursor-pointer bg-emerald-500 hover:bg-emerald-600 text-white"
                  >
                    Ya, Tandai Selesai
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        )}
      </div>
    );
  };

  return (
    <div>
      {canManageTimeline && (
        <div className="flex justify-between items-center mb-6 gap-3">
          <div className="flex items-center gap-2">
            {!isEditMode ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsEditMode(true)}
                className="rounded-xl text-[11px] font-semibold bg-white border-slate-200 text-slate-700 hover:bg-slate-50 dark:bg-transparent dark:border-slate-700 dark:text-slate-300 cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5 mr-1.5" />
                Mode Edit
              </Button>
            ) : (
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsEditMode(false)}
                  className="rounded-xl text-[11px] font-semibold bg-white border-slate-200 text-slate-700 hover:bg-slate-50 dark:bg-transparent dark:border-slate-700 dark:text-slate-300 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5 mr-1.5" />
                  Batal
                </Button>
                <Button
                  size="sm"
                  onClick={saveOrder}
                  disabled={reorderMutation.isPending}
                  className="rounded-xl text-[11px] font-semibold bg-emerald-500 hover:bg-emerald-600 text-white cursor-pointer"
                >
                  {reorderMutation.isPending ? (
                    <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" />
                  ) : (
                    <Save className="w-3.5 h-3.5 mr-1.5" />
                  )}
                  Simpan Urutan
                </Button>
              </div>
            )}
          </div>

          {/* Tombol Tambah Task hanya muncul di Mode Edit */}
          {isEditMode && (
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="rounded-xl text-[11px] font-semibold bg-white border-slate-200 text-slate-700 hover:bg-slate-50 dark:bg-transparent dark:border-slate-700 dark:text-slate-300 cursor-pointer"
                onClick={() => {
                  setSelectedTaskToEdit(null);
                  setModalOpen(true);
                }}
              >
                + Tambah Task
              </Button>
              {items.length === 0 && (
                <Button
                  size="sm"
                  variant="ghost"
                  className="rounded-xl text-[11px] font-semibold cursor-pointer text-slate-400 hover:text-slate-600"
                  onClick={() => generateTemplateMutation.mutate()}
                  disabled={generateTemplateMutation.isPending}
                >
                  <Sparkles className="w-3.5 h-3.5 mr-1.5" />
                  Gunakan Template
                </Button>
              )}
            </div>
          )}
        </div>
      )}

      <TimelineFormModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        jobId={jobId}
        timelineToEdit={selectedTaskToEdit}
        role={role}
      />

      {/* ==================== EDIT MODE: Sortable List ==================== */}
      {isEditMode ? (
        <div className="space-y-3 py-2">
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={localItems.map((i) => i.job_timeline_id.toString())}
              strategy={verticalListSortingStrategy}
            >
              <div className="space-y-3">
                {localItems.map((item, index) => (
                  <SortableTask
                    key={item.job_timeline_id}
                    item={item}
                    index={index}
                    total={localItems.length}
                    canManage={canManageTimeline}
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>

          {localItems.length === 0 && (
            <div className="text-center py-12 border-2 border-dashed border-slate-100 dark:border-white/5 rounded-2xl">
              <p className="text-sm text-slate-400">
                Belum ada task. Klik &quot;+ Tambah Task&quot; untuk memulai.
              </p>
            </div>
          )}
        </div>
      ) : (
        <>
          {/* ==================== NORMAL MODE: Tampilan yang sudah ada ==================== */}
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="w-14 i-14 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-slate-300 dark:text-slate-600" />
              </div>
              <p className="text-slate-400 font-medium text-sm">
                Belum ada timeline untuk project ini.
              </p>
              {!canManageTimeline && (
                <p className="text-[11px] text-slate-400 mt-2">
                  Hanya Admin atau Agency/PIC yang dapat mengatur timeline.
                </p>
              )}
            </div>
          ) : (
            <>
      {/* ==================== MOBILE: Accordion ==================== */}
      <div className="md:hidden">
        <div className="relative">
          <div>
            {items.map((item, index) => {
              const itemDone = item.status === "DONE";
              const itemRevision = item.status === "REVISION";
              const isActive = index === selectedIndex;
              const isLast = index === items.length - 1;
              const nextDone = !isLast && items[index + 1]?.status === "DONE";

              return (
                <div key={item.job_timeline_id} className="relative">
                  {/* Colored vertical connector */}
                  {!isLast && (
                    <div
                      className={cn(
                        "absolute left-[13px] top-[14px] -bottom-[14px] w-0.5 z-0",
                        itemDone && nextDone
                          ? "bg-emerald-400 dark:bg-emerald-500/50"
                          : itemDone
                            ? "bg-gradient-to-b from-emerald-400 to-slate-300 dark:from-emerald-500/50 dark:to-white/15"
                            : "bg-slate-300 dark:bg-white/15",
                      )}
                    />
                  )}

                  {/* Row header */}
                  <button
                    onClick={() => handleSelect(index)}
                    className={cn(
                      "relative flex items-center gap-3 w-full text-left pl-0 pr-3 py-2.5 rounded-xl transition-all duration-200 cursor-pointer",
                      isActive
                        ? "bg-slate-50 dark:bg-white/5"
                        : "hover:bg-slate-50/50 dark:hover:bg-white/[0.02]",
                    )}
                  >
                    <StatusNode
                      status={item.status}
                      index={index}
                      isActive={isActive}
                      size="sm"
                    />
                    <div className="flex-1 min-w-0">
                      <p
                        className={cn(
                          "text-sm font-semibold truncate transition-colors duration-200",
                          itemDone
                            ? "text-emerald-700 dark:text-emerald-400"
                            : isActive
                              ? "text-slate-800 dark:text-white"
                              : "text-slate-500 dark:text-slate-400",
                        )}
                      >
                        {item.title}
                      </p>
                    </div>
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 text-slate-300 shrink-0 transition-transform duration-300 ease-in-out",
                        isActive && "rotate-180 text-primary",
                      )}
                    />
                  </button>

                  {/* Expanded detail */}
                  <div
                    className={cn(
                      "grid transition-all duration-300 ease-in-out",
                      isActive
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="overflow-hidden">
                      <div
                        className={cn(
                          "ml-10 mr-1 mb-3 mt-1 p-4 rounded-xl border transition-colors duration-200",
                          itemDone
                            ? "bg-emerald-50/50 dark:bg-emerald-500/5 border-emerald-200/50 dark:border-emerald-500/10"
                            : itemRevision
                              ? "bg-amber-50/50 dark:bg-amber-500/5 border-amber-200/50 dark:border-amber-500/10"
                              : "bg-white dark:bg-white/[0.02] border-slate-100 dark:border-white/5",
                        )}
                      >
                        <DetailContent item={item} index={index} />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ==================== DESKTOP: Horizontal + Card ==================== */}
      <div className="hidden md:block space-y-6">
        {/* Horizontal track */}
        <div className="py-2 px-2">
          <div className="flex items-center w-full">
            {items.map((item, index) => {
              const itemDone = item.status === "DONE";
              const isActive = index === selectedIndex;
              const isLast = index === items.length - 1;

              return (
                <div
                  key={item.job_timeline_id}
                  className={cn("flex items-center", !isLast && "flex-1")}
                >
                  <div className="relative group">
                    <button
                      onClick={() => handleSelect(index)}
                      className="cursor-pointer"
                    >
                      <StatusNode
                        status={item.status}
                        index={index}
                        isActive={isActive}
                      />
                    </button>
                    {/* Tooltip */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-20">
                      <div className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[11px] font-semibold px-3 py-1.5 rounded-lg whitespace-nowrap shadow-lg">
                        {item.title}
                        <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-px">
                          <div className="w-2 h-2 bg-slate-900 dark:bg-white rotate-45" />
                        </div>
                      </div>
                    </div>
                  </div>
                  {!isLast && (
                    <div
                      className={cn(
                        "flex-1 h-0.5 transition-colors duration-300",
                        itemDone && items[index + 1]?.status === "DONE"
                          ? "bg-emerald-400 dark:bg-emerald-500/50"
                          : itemDone
                            ? "bg-gradient-to-r from-emerald-400 to-slate-200 dark:from-emerald-500/50 dark:to-white/10"
                            : "bg-slate-200 dark:bg-white/10",
                      )}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Desktop detail card with transition */}
        <div
          className={cn(
            "transition-all duration-300 ease-in-out",
            isTransitioning
              ? "opacity-0 translate-y-2 scale-[0.98]"
              : "opacity-100 translate-y-0 scale-100",
          )}
        >
          {selected && (
            <div
              className={cn(
                "rounded-xl border p-5 transition-colors duration-300",
                isDone
                  ? "bg-emerald-50/50 dark:bg-emerald-500/5 border-emerald-200/50 dark:border-emerald-500/10"
                  : isRevision
                    ? "bg-amber-50/50 dark:bg-amber-500/5 border-amber-200/50 dark:border-amber-500/10"
                    : "bg-white dark:bg-white/[0.02] border-slate-200 dark:border-white/10",
              )}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <h3
                    className={cn(
                      "font-bold text-base mb-1 transition-colors duration-200",
                      isDone
                        ? "text-emerald-800 dark:text-emerald-300"
                        : "text-slate-800 dark:text-white",
                    )}
                  >
                    {selected.title}
                  </h3>
                  <DetailContent item={selected} index={selectedIndex} />
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <Button
                    variant="outline"
                    size="icon"
                    disabled={selectedIndex === 0}
                    onClick={() => handleNav("prev")}
                    className="h-8 w-8 rounded-lg cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    disabled={selectedIndex === items.length - 1}
                    onClick={() => handleNav("next")}
                    className="h-8 w-8 rounded-lg cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
