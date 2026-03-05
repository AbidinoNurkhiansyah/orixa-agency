import { apiClient } from './api-client';
import type { AgencyUser, TalentUser, User } from '@/types';

export const agencyService = {
    // PIC Management
    getPics: async () => {
        return apiClient<User[]>('/agency/pics');
    },
    getPicById: async (id: number) => {
        return apiClient<User>(`/agency/pics/${id}`);
    },
    createPic: async (data: any) => {
        return apiClient<User>('/agency/pics', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },
    updatePic: async (id: number, data: any) => {
        return apiClient<User>(`/agency/pics/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data),
        });
    },
    deletePic: async (id: number) => {
        return apiClient<any>(`/agency/pics/${id}`, {
            method: 'DELETE',
        });
    },

    // Talent Management (Agency context)
    getTalents: async () => {
        return apiClient<TalentUser[]>('/agency/talents');
    },
    getTalentById: async (id: number) => {
        return apiClient<TalentUser>(`/agency/talents/${id}`);
    },
    createTalent: async (data: any) => {
        return apiClient<TalentUser>('/agency/talents', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },
    updateTalent: async (id: number, data: any) => {
        return apiClient<TalentUser>(`/agency/talents/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data),
        });
    },
    deleteTalent: async (id: number) => {
        return apiClient<any>(`/agency/talents/${id}`, {
            method: 'DELETE',
        });
    },
};
