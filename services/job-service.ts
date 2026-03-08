import { apiClient } from './api-client';
import { Job } from '@/types';

export const jobService = {
    getAll: async () => {
        const response = await apiClient<Job[] | { data: Job[] }>('/agency/jobs');
        return Array.isArray(response) ? response : response.data;
    },
    getById: (id: number) => apiClient<Job>(`/agency/jobs/${id}`),
    create: (data: Partial<Job>) =>
        apiClient<Job>('/agency/jobs', {
            method: 'POST',
            body: JSON.stringify(data),
        }),
    getStats: () => apiClient<{
        activeJobs: { value: number; trend: number };
        draftJobs: { value: number; trend: number };
        completedJobs: { value: number; trend: number };
        pendingPayment: { value: number; trend: number };
    }>('/agency/jobs/stats'),

    update: (id: number, data: Partial<Job>) =>
        apiClient<Job>(`/agency/jobs/${id}`, {
            method: 'PATCH',
            body: JSON.stringify(data),
        }),
    delete: (id: number) =>
        apiClient<{ message: string }>(`/agency/jobs/${id}`, {
            method: 'DELETE',
        }),
};
