import { apiClient } from './api-client';
import type { Job, JobStatus } from '@/types';

export interface DashboardStatsData {
    jobRunning: number;
    jobComplete: number;
    clientActive: number;
    talentActive: number;
}

export interface MonthlyJobStats {
    month: string;
    jobRunning: number;
    jobComplete: number;
}

export interface MonthlyUserStats {
    month: string;
    clientActive: number;
    talentActive: number;
}

export const adminService = {
    getDashboardStats: async () => {
        return apiClient<DashboardStatsData>('/dashboard/stats');
    },

    getAllJobs: async () => {
        const response = await apiClient<Job[] | { data: Job[] }>('/admin/jobs');
        return Array.isArray(response) ? response : response.data;
    },

    getJobsMonthlyStats: async () => {
        return apiClient<MonthlyJobStats[]>('/dashboard/jobs-monthly');
    },

    getUsersMonthlyStats: async () => {
        return apiClient<MonthlyUserStats[]>('/dashboard/users-monthly');
    },

    getJobById: async (id: number) => {
        const response = await apiClient<Job | { data: Job }>(`/admin/jobs/${id}`);
        return 'data' in response ? response.data : response;
    },
    updateStatus: async (id: number, status: string) => {
        const response = await apiClient<Job | { data: Job }>(`/admin/jobs/${id}/status`, {
            method: 'PATCH',
            body: JSON.stringify({ status }),
        });
        return 'data' in response ? response.data : response;
    },

    // User/Agency management
    getAgencies: async () => {
        return apiClient<any[]>('/admin/agencies');
    },
    getAgencyById: async (id: number) => {
        return apiClient<any>(`/admin/agencies/${id}`);
    },
    createAgency: async (data: any) => {
        return apiClient<any>('/admin/agencies', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },
    updateAgency: async (id: number, data: any) => {
        return apiClient<any>(`/admin/agencies/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data),
        });
    },
    deleteAgency: async (id: number) => {
        return apiClient<any>(`/admin/agencies/${id}`, {
            method: 'DELETE',
        });
    },
};
