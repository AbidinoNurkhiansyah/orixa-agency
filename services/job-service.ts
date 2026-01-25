import { apiClient } from './api-client';
import { Job } from '@/types';

export const jobService = {
    getAll: () => apiClient<Job[]>('/client/jobs'),
    getById: (id: number) => apiClient<Job>(`/client/jobs/${id}`),
    create: (data: Partial<Job>) =>
        apiClient<Job>('/client/jobs', {
            method: 'POST',
            body: JSON.stringify(data),
        }),
    updateStatus: (id: number, status: string) =>
        apiClient<Job>(`/client/jobs/${id}/status`, {
            method: 'PATCH',
            body: JSON.stringify({ status }),
        }),
    getStats: () => apiClient<{
        activeJobs: { value: number; trend: number };
        draftJobs: { value: number; trend: number };
        completedJobs: { value: number; trend: number };
        pendingPayment: { value: number; trend: number };
    }>('/client/jobs/stats'),
    update: (id: number, data: Partial<Job>) =>
        apiClient<Job>(`/client/jobs/${id}`, {
            method: 'PATCH',
            body: JSON.stringify(data),
        }),
    delete: (id: number) =>
        apiClient<{ message: string }>(`/client/jobs/${id}`, {
            method: 'DELETE',
        }),
};
