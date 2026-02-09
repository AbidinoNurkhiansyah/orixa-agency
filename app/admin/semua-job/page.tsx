'use client';

import { useQuery } from '@tanstack/react-query';
import { adminService } from '@/services/admin-service';
import { JobListTable } from '@/features/jobs/components/job-list-table';

export default function AdminAllJobsPage() {
  const { data: jobs, isLoading, error } = useQuery({
    queryKey: ['admin-jobs'],
    queryFn: adminService.getAllJobs,
  });

  return (
    <div className="space-y-6">
      <JobListTable 
        jobs={jobs} 
        isLoading={isLoading} 
        error={error} 
        title="Admin Project Management"
        basePath="/admin/semua-job"
        isAdmin={true}
      />
    </div>
  );
}
