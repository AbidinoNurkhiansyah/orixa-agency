'use client';

import { Job, JobTimeline } from '@/types';
import { JobHero } from './job-detail/organisms/job-hero';
import { JobMetricsBar } from './job-detail/organisms/job-metrics-bar';
import { JobMainContent } from './job-detail/organisms/job-main-content';
import { JobSidebar } from './job-detail/organisms/job-sidebar';
import { JobTimelineSection } from './job-detail/organisms/job-timeline-section';

interface JobDetailViewProps {
  job: Job;
  timeline: JobTimeline[];
  role: 'ADMIN' | 'TALENT' | 'CLIENT';
}

export function JobDetailView({ job, timeline, role }: JobDetailViewProps) {
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-1000 pb-20">
      
      {/* 1. Immersive Hero Header */}
      <JobHero job={job} />

      {/* 2. Key Metrics Bar */}
      <JobMetricsBar job={job} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* 3. Main Content (Left) */}
        <JobMainContent job={job} />

        {/* 4. Sidebar (Right) */}
        <JobSidebar job={job} role={role} />
      </div>

      {/* 5. Timeline Section */}
      <JobTimelineSection timeline={timeline} role={role} />
      
    </div>
  );
}
