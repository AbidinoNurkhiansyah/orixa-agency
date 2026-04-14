export type JobStatus = 'DRAFT' | 'CONTRACT_SIGNED' | 'DP_RECEIVED' | 'ACTIVE' | 'RUNNING' | 'PAID' | 'COMPLETED' | 'CANCELLED';

export interface Job {
    job_id: number;
    title: string;
    description: string;
    status: JobStatus;
    client_id: number;
    admin_id: number;
    job_type: 'NON_VISIT' | 'VISIT';
    social_media: string[];
    total_amount: number;
    dp_amount: number;

    // Periods
    registration_start_date: string;
    registration_end_date: string;
    campaign_start_date: string;
    campaign_end_date: string;
    post_start_date: string;
    post_end_date: string;

    // Influencer Criteria
    age_min?: number;
    age_max?: number;
    niche?: string;
    gender_target?: 'male' | 'female' | 'female_hijab' | 'female_non_hijab' | 'all';
    min_followers?: number;
    influencer_categories?: { name: string; count: number; fee: number }[];

    // Details
    campaign_about?: string;
    sow?: string;
    benefits?: string[];
    related_links?: { url: string }[];
    caption_rules?: string;

    // Visit & Hybrid Specifics
    location?: string[];
    visit_time?: string[];
    talent_domicile?: string[];

    start_date?: string;
    end_date?: string;
    created_at: string;
    updated_at: string;
    contract?: any;
    timelines?: JobTimeline[];
    payments?: any[];
    client?: {
        username: string;
        email: string;
        role?: string;
    };
}

export interface JobTimeline {
    job_timeline_id: number;
    job_id: number;
    title: string;
    description: string;
    assigned_role: 'ADMIN' | 'TALENT';
    assigned_user_id?: number;
    due_date?: string;
    status: 'PENDING' | 'DONE' | 'REVISION';
    sort_order: number;
    created_at: string;
    updated_at: string;
}
