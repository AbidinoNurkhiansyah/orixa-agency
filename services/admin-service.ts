import { apiClient } from './api-client';

export interface DashboardStatsData {
    jobRunning: number;
    jobDraft: number;
    clientActive: number;
    talentActive: number;
}

export const adminService = {
    getDashboardStats: async () => {
        return apiClient<DashboardStatsData>('/dashboard/stats');
    },
};
