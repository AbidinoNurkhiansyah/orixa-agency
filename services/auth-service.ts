import { apiClient } from "./api-client";

export interface RegisterAgencyData {
    username: string;
    email: string;
    password: string;
    password_confirmation: string;
    company_name: string;
    brand_name?: string;
    address: string;
    description?: string;
    pic_name: string;
    phone: string;
    pic_role?: string;
}

export const authService = {
    registerAgency: async (data: RegisterAgencyData) => {
        return apiClient('/auth/register/agency', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },
};
