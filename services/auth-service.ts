import { apiClient } from "./api-client";

export interface RegisterClientData {
    username: string;
    email: string;
    password: string;
    company_name: string;
    phone: string;
    address: string;
}

export const authService = {
    registerClient: async (data: RegisterClientData) => {
        return apiClient('/auth/register/client', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },
};
