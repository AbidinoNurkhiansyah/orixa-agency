import { apiClient } from "./api-client";

export interface RegisterAgencyData {
    email: string;
    password: string;
    company_name: string;
    phone: string;
    address: string;
}

export const authService = {
    registerAgency: async (data: RegisterAgencyData) => {
        return apiClient('/auth/register/agency', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },
};
