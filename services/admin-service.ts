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
        return apiClient<Job[]>('/admin/jobs');
    },

    getJobsMonthlyStats: async () => {
        return apiClient<MonthlyJobStats[]>('/dashboard/jobs-monthly');
    },

    getUsersMonthlyStats: async () => {
        return apiClient<MonthlyUserStats[]>('/dashboard/users-monthly');
    },

    getJobById: async (id: number) => {
        return apiClient<Job>(`/admin/jobs/${id}`);
    },
    updateStatus: async (id: number, status: string) => {
        return apiClient<Job>(`/admin/jobs/${id}/status`, {
            method: 'PATCH',
            body: JSON.stringify({ status }),
        });
    },
};
