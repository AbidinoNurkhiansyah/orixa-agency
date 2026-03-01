import { apiClient } from './api-client';
import { JobTimeline } from '@/types';

export const timelineService = {
    // Get timelines for a job (admin)
    getByJobId: (jobId: number) =>
        apiClient<JobTimeline[]>(`/admin/jobs/${jobId}/timelines`),

    // Create a new timeline task (admin)
    create: (jobId: number, data: Partial<JobTimeline>) =>
        apiClient<JobTimeline>(`/admin/jobs/${jobId}/timelines`, {
            method: 'POST',
            body: JSON.stringify(data),
        }),

    // Update timeline task (admin)
    update: (id: number, data: Partial<JobTimeline>) =>
        apiClient<JobTimeline>(`/admin/timelines/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data),
        }),

    // Update timeline status (admin & talent)
    updateStatus: (id: number, status: JobTimeline['status']) =>
        apiClient<JobTimeline>(`/timelines/${id}/status`, {
            method: 'PATCH',
            body: JSON.stringify({ status }),
        }),

    // Delete timeline task (admin)
    delete: (id: number) =>
        apiClient<{ message: string }>(`/admin/timelines/${id}`, {
            method: 'DELETE',
        }),
};
