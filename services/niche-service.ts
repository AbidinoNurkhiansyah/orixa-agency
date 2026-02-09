import { apiClient } from './api-client';

export interface Niche {
    niche_id: number;
    name: string;
    slug: string;
}

export const nicheService = {
    getAll: () => apiClient<Niche[]>('/niches'),
    getById: (id: number) => apiClient<Niche>(`/niches/${id}`),
};
