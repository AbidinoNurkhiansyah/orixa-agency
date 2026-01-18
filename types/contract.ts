export interface Contract {
    contract_id: number;
    job_id: number;
    contract_number: string;
    file_url: string;
    status: 'DRAFT' | 'SIGNED';
    signed_client_at?: string;
    signed_talent_at?: string;
    signed_company_at?: string;
    created_at: string;
    updated_at: string;
}
