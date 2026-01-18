import { apiClient } from './api-client';
import { Job } from '@/types';

export const jobService = {
    getAll: () => apiClient<Job[]>('/jobs'),
    getById: (id: number) => apiClient<Job>(`/jobs/${id}`),
    create: (data: Partial<Job>) =>
        apiClient<Job>('/jobs', {
            method: 'POST',
            body: JSON.stringify(data),
        }),
    updateStatus: (id: number, status: string) =>
        apiClient<Job>(`/jobs/${id}/status`, {
            method: 'PATCH',
            body: JSON.stringify({ status }),
        }),
};
