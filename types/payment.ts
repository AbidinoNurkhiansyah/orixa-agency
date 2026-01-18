export interface Payment {
    payment_id: number;
    job_id: number;
    talent_id?: number;
    type: 'DP' | 'FULL' | 'PAYOUT';
    amount: number;
    status: 'PENDING' | 'PAID';
    paid_at?: string;
    created_at: string;
    updated_at: string;
}
