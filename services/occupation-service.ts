import { apiClient } from './api-client';

export interface Occupation {
    id: number;
    name: string;
    slug: string;
}

export const occupationService = {
    getAll: () => apiClient<Occupation[]>('/occupations'),
    create: (name: string) => apiClient<Occupation>('/occupations', {
        method: 'POST',
        body: JSON.stringify({ name }),
    }),
};
