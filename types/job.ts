export type JobStatus = 'DRAFT' | 'CONTRACT_SIGNED' | 'DP_RECEIVED' | 'ACTIVE' | 'RUNNING' | 'PAID' | 'COMPLETED' | 'CANCELLED';

export interface Job {
    job_id: number;
    title: string;
    description: string;
    status: JobStatus;
    client_id: number;
    admin_id: number;
    dp_amount: number;
    total_amount: number;
    start_date?: string;
    end_date?: string;
    created_at: string;
    updated_at: string;
    contract?: any;
    timelines?: JobTimeline[];
    payments?: any[];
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
    created_at: string;
    updated_at: string;
}
