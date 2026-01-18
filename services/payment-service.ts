import { apiClient } from './api-client';
import { Payment } from '@/types';

export const paymentService = {
    getJobPayments: (jobId: number) =>
        apiClient<Payment[]>(`/jobs/${jobId}/payments`),

    getIncomingPayments: () =>
        apiClient<Payment[]>('/admin/payments/incoming'),

    getTalentPayouts: () =>
        apiClient<Payment[]>('/admin/payments/payouts'),

    createPayment: (data: Partial<Payment>) =>
        apiClient<Payment>('/payments', {
            method: 'POST',
            body: JSON.stringify(data),
        }),

    updateStatus: (paymentId: number, status: 'PENDING' | 'PAID') =>
        apiClient<Payment>(`/payments/${paymentId}/status`, {
            method: 'PATCH',
            body: JSON.stringify({ status }),
        }),
};
