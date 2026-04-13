"use client";

import { JobTimeline } from "@/types";
import { TimelineBase } from "../../timeline/timeline-base";
import { timelineService } from "@/services/timeline-service";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

interface JobTimelineSectionProps {
  timeline: JobTimeline[];
  role: "ADMIN" | "TALENT" | "AGENCY" | "PIC";
  jobId: number;
  isAgencyJob?: boolean;
}

export function JobTimelineSection({
  timeline,
  role,
  jobId,
  isAgencyJob,
}: JobTimelineSectionProps) {
  const doneCount = timeline.filter((t) => t.status === "DONE").length;
  const revisionCount = timeline.filter((t) => t.status === "REVISION").length;
  const progress = timeline.length > 0 ? Math.round((doneCount / timeline.length) * 100) : 0;
  const queryClient = useQueryClient();

  const updateStatusMutation = useMutation({
    mutationFn: ({
      id,
      status,
    }: {
      id: number;
      status: JobTimeline["status"];
    }) => timelineService.updateStatus(id, status),
    onSuccess: () => {
      toast.success("Status timeline berhasil diupdate!");
      queryClient.invalidateQueries({ queryKey: ["client-job"] });
      queryClient.invalidateQueries({ queryKey: ["admin-job"] });
      queryClient.invalidateQueries({ queryKey: ["agency-job"] });
      queryClient.invalidateQueries({ queryKey: ["talent-job"] });
    },
    onError: () => {
      toast.error("Gagal mengupdate status timeline.");
    },
  });

  const handleUpdateStatus = (
    taskId: number,
    status: JobTimeline["status"],
  ) => {
    updateStatusMutation.mutate({ id: taskId, status });
  };

  return (
    <div className="space-y-6">
      {/* Progress summary */}
      {timeline.length > 0 && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-white/5">
          <div className="flex items-center gap-6">
            {/* Progress bar */}
            <div className="flex items-center gap-3">
              <div className="w-32 h-2 bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500 rounded-full transition-all duration-700"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="text-sm font-bold text-slate-700 dark:text-slate-300 tabular-nums">
                {progress}%
              </span>
            </div>

            {/* Counters */}
            <div className="flex items-center gap-3 text-xs font-medium text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                {doneCount} selesai
              </span>
              {revisionCount > 0 && (
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  {revisionCount} revisi
                </span>
              )}
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600" />
                {timeline.length - doneCount - revisionCount} pending
              </span>
            </div>
          </div>

          <span className="text-xs font-semibold text-slate-400">
            {doneCount} dari {timeline.length} task
          </span>
        </div>
      )}

      {/* Timeline */}
      <TimelineBase
        items={timeline}
        role={role}
        onUpdateStatus={handleUpdateStatus}
        jobId={jobId}
        isAgencyJob={isAgencyJob}
      />
    </div>
  );
}
