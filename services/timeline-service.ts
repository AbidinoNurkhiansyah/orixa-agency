import { apiClient } from './api-client';
import { JobTimeline } from '@/types';

export const timelineService = {
    // Get timelines for a job (admin/agency)
    getByJobId: (jobId: number, asAgency: boolean = false) =>
        apiClient<JobTimeline[]>(`/${asAgency ? 'agency' : 'admin'}/jobs/${jobId}/timelines`),

    // Create a new timeline task (admin/agency)
    create: (jobId: number, data: Partial<JobTimeline>, asAgency: boolean = false) =>
        apiClient<JobTimeline>(`/${asAgency ? 'agency' : 'admin'}/jobs/${jobId}/timelines`, {
            method: 'POST',
            body: JSON.stringify(data),
        }),

    // Update timeline task (admin/agency)
    update: (id: number, data: Partial<JobTimeline>, asAgency: boolean = false) =>
        apiClient<JobTimeline>(`/${asAgency ? 'agency' : 'admin'}/timelines/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data),
        }),

    // Update timeline status (admin/agency & talent)
    updateStatus: (id: number, status: JobTimeline['status']) =>
        apiClient<JobTimeline>(`/timelines/${id}/status`, {
            method: 'PATCH',
            body: JSON.stringify({ status }),
        }),

    // Delete timeline task (admin/agency)
    delete: (id: number, asAgency: boolean = false) =>
        apiClient<{ message: string }>(`/${asAgency ? 'agency' : 'admin'}/timelines/${id}`, {
            method: 'DELETE',
        }),

    // Generate default timeline template (admin/agency)
    generateTemplate: (jobId: number, asAgency: boolean = false) =>
        apiClient<JobTimeline[]>(`/${asAgency ? 'agency' : 'admin'}/jobs/${jobId}/timelines/generate-template`, {
            method: 'POST',
        }),

    // Reorder timeline tasks (admin/agency)
    reorder: (jobId: number, orders: { job_timeline_id: number; sort_order: number }[], asAgency: boolean = false) =>
        apiClient<{ message: string }>(`/${asAgency ? 'agency' : 'admin'}/jobs/${jobId}/timelines/reorder`, {
            method: 'PUT',
            body: JSON.stringify({ orders }),
        }),
};
