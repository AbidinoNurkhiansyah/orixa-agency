export type UserRole = 'ADMIN' | 'TALENT' | 'AGENCY' | 'PIC' | 'CLIENT';
export type UserStatus = 'ACTIVE' | 'SUSPENDED';

export interface User {
    user_id: number;
    username: string;
    email: string;
    role: UserRole;
    status: UserStatus;
    agency_id: number | null;
    created_at: string;
    updated_at: string;
}

export interface ClientProfile {
    client_id: number;
    user_id: number;
    company_name: string;
    brand_name?: string;
    phone: string;
    address?: string;
    description?: string;
    pic_name: string;
    pic_role?: string;
    instagram_link?: string;
}

export interface TalentSocialMedia {
    social_media_id: number;
    talent_id: number;
    platform: 'instagram' | 'tiktok' | 'youtube';
    username: string;
    followers_count: number;
    link?: string;
    avg_views?: number;
    engagement_rate?: number;
}

export interface TalentProfile {
    talent_id: number;
    user_id: number;
    full_name: string;
    niche: string;
    followers: number;
    platform: string;
    payout_bank: string;
    domicile?: string;
    age?: number;
    job?: string;
    marital_status: 'single' | 'married';
    gender: 'male' | 'female_non_hijab' | 'female_hijab';
    social_media?: TalentSocialMedia[];
}

export interface AgencyUser extends User {
    clientProfile?: ClientProfile;
}

export interface ClientUser extends User {
    clientProfile?: ClientProfile;
}

export interface TalentUser extends User {
    talentProfile?: TalentProfile;
}
