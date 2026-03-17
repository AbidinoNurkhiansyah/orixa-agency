"use client";

import * as React from "react";
import { useQuery } from "@tanstack/react-query";
import { jobService } from "@/services/job-service";
import { JobListTable } from "@/features/jobs/components/job-list-table";

export default function MyJobsPage() {
  const {
    data: jobs,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["agency-jobs"],
    queryFn: () => jobService.getAll(),
  });

  return (
    <div className="pt-1">
      <JobListTable 
        jobs={jobs} 
        isLoading={isLoading} 
        error={error} 
        basePath="/agency/job-saya"
      />
    </div>
  );
}
