"use client";

import { Job, JobTimeline } from "@/types";
import { JobHero } from "./job-detail/organisms/job-hero";
import { JobMetricsBar } from "./job-detail/organisms/job-metrics-bar";
import { JobMainContent } from "./job-detail/organisms/job-main-content";
import { JobSidebar } from "./job-detail/organisms/job-sidebar";
import { JobTimelineSection } from "./job-detail/organisms/job-timeline-section";
import { ContractViewer } from "@/features/contracts/components/contract-viewer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ClipboardList, Timer, FileSignature } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface JobDetailViewProps {
  job: Job;
  timeline: JobTimeline[];
  role: "ADMIN" | "TALENT" | "AGENCY" | "PIC";
}

export function JobDetailView({ job, timeline, role }: JobDetailViewProps) {
  const doneCount = timeline.filter((t) => t.status === "DONE").length;
  const hasTimeline = timeline.length > 0;

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-1000 overflow-x-clip">
      {/* 1. Immersive Hero Header */}
      <JobHero job={job} />

      {/* 2. Key Metrics Bar */}
      <JobMetricsBar job={job} />

      {/* 3. Tabbed Content */}
      <Tabs defaultValue="detail" className="w-full">
        <TabsList className="w-full md:w-auto h-auto bg-slate-100 dark:bg-white/5 p-1.5 rounded-2xl gap-1 border border-slate-200 dark:border-white/10 flex justify-start md:justify-center overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <TabsTrigger
            value="detail"
            className="shrink-0 rounded-xl px-6 py-3 font-bold text-sm data-[state=active]:bg-white dark:data-[state=active]:bg-white/10 data-[state=active]:shadow-sm transition-all cursor-pointer gap-2"
          >
            <ClipboardList className="w-4 h-4" />
            Detail Project
          </TabsTrigger>
          <TabsTrigger
            value="timeline"
            className="shrink-0 rounded-xl px-6 py-3 font-bold text-sm data-[state=active]:bg-white dark:data-[state=active]:bg-white/10 data-[state=active]:shadow-sm transition-all cursor-pointer gap-2"
          >
            <Timer className="w-4 h-4" />
            Timeline
            {hasTimeline && (
              <Badge
                variant="secondary"
                className="ml-1 h-5 min-w-5 px-1.5 rounded-full text-[10px] font-black bg-primary/10 text-primary border-none"
              >
                {doneCount}/{timeline.length}
              </Badge>
            )}
          </TabsTrigger>
          {(role === "ADMIN" || role === "AGENCY" || role === "PIC") && (
            <TabsTrigger
              value="contract"
              className="shrink-0 rounded-xl px-6 py-3 font-bold text-sm data-[state=active]:bg-white dark:data-[state=active]:bg-white/10 data-[state=active]:shadow-sm transition-all cursor-pointer gap-2"
            >
              <FileSignature className="w-4 h-4" />
              Kontrak & Legal
            </TabsTrigger>
          )}
        </TabsList>

        <TabsContent value="detail" className="mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Main Content (Left) */}
            <JobMainContent job={job} />
            {/* Sidebar (Right) */}
            <JobSidebar job={job} role={role as any} />
          </div>
        </TabsContent>

        <TabsContent value="timeline" className="mt-8">
          <JobTimelineSection
            timeline={timeline}
            role={role as any}
            jobId={job.job_id}
            isAgencyJob={job.client?.role === 'AGENCY'}
          />
        </TabsContent>

        {(role === "ADMIN" || role === "AGENCY" || role === "PIC") && (
          <TabsContent value="contract" className="mt-8">
            <ContractViewer 
              job={job} 
              userRole={role}
            />
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}
