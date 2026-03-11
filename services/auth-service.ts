import { apiClient } from "./api-client";

export interface RegisterAgencyData {
    username: string;
    email: string;
    password: string;
    password_confirmation: string;
    company_name: string;
    brand_name?: string;
    instagram_link: string;
    address: string;
    description?: string;
    pic_name: string;
    phone: string;
    pic_role?: string;
}

export const authService = {
    registerClient: async (data: RegisterAgencyData) => {
        return apiClient('/auth/register/client', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },
    registerAgency: async (data: RegisterAgencyData) => {
        return apiClient('/auth/register/agency', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },
    checkPhoneUnique: async (phone: string): Promise<{ isUnique: boolean }> => {
        return apiClient('/auth/check-phone', {
            method: 'POST',
            body: JSON.stringify({ phone }),
        });
    },
    checkEmailUnique: async (email: string): Promise<{ isUnique: boolean }> => {
        return apiClient('/auth/check-email', {
            method: 'POST',
            body: JSON.stringify({ email }),
        });
    },
};
