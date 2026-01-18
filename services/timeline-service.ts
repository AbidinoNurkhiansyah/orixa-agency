import { apiClient } from './api-client';
import { JobTimeline } from '@/types';

export const timelineService = {
    getByJobId: (jobId: number) => apiClient<JobTimeline[]>(`/jobs/${jobId}/timeline`),

    createTask: (jobId: number, data: Partial<JobTimeline>) =>
        apiClient<JobTimeline>(`/jobs/${jobId}/timeline`, {
            method: 'POST',
            body: JSON.stringify(data),
        }),

    updateTask: (taskId: number, data: { status?: string; title?: string; description?: string; due_date?: string }) =>
        apiClient<JobTimeline>(`/timeline/${taskId}`, {
            method: 'PATCH',
            body: JSON.stringify(data),
        }),

    deleteTask: (taskId: number) =>
        apiClient<{ success: boolean }>(`/timeline/${taskId}`, {
            method: 'DELETE',
        }),
};
