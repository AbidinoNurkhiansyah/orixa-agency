export type UserRole = 'ADMIN' | 'TALENT' | 'CLIENT';
export type UserStatus = 'ACTIVE' | 'SUSPENDED';

export interface User {
    user_id: number;
    username: string;
    email: string;
    role: UserRole;
    status: UserStatus;
    created_at: string;
    updated_at: string;
}

export interface ClientProfile {
    client_id: number;
    user_id: number;
    company_name: string;
    phone: string;
    address?: string;
}

export interface TalentProfile {
    talent_id: number;
    user_id: number;
    niche: string;
    followers: number;
    platform: string;
    payout_bank: string;
}
