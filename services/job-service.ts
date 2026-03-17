import { apiClient } from './api-client';
import { Job } from '@/types';

export const jobService = {
    getAll: async () => {
        const response = await apiClient<Job[] | { data: Job[] }>('/agency/jobs');
        return Array.isArray(response) ? response : response.data;
    },
    getById: async (id: number) => {
        const response = await apiClient<Job | { data: Job }>(`/agency/jobs/${id}`);
        return 'data' in response ? response.data : response;
    },
    create: async (data: Partial<Job>) => {
        const response = await apiClient<Job | { data: Job }>('/agency/jobs', {
            method: 'POST',
            body: JSON.stringify(data),
        });
        return 'data' in response ? response.data : response;
    },
    getStats: () => apiClient<{
        activeJobs: { value: number; trend: number };
        draftJobs: { value: number; trend: number };
        completedJobs: { value: number; trend: number };
        pendingPayment: { value: number; trend: number };
    }>('/agency/jobs/stats'),

    update: async (id: number, data: Partial<Job>) => {
        const response = await apiClient<Job | { data: Job }>(`/agency/jobs/${id}`, {
            method: 'PATCH',
            body: JSON.stringify(data),
        });
        return 'data' in response ? response.data : response;
    },
    delete: (id: number) =>
        apiClient<{ message: string }>(`/agency/jobs/${id}`, {
            method: 'DELETE',
        }),
};
