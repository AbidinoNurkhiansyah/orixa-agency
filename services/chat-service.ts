import { apiClient } from './api-client';

export interface ChatMessage {
    chat_id: number;
    job_id?: number | null;
    sender_id: number;
    receiver_id?: number;
    message: string;
    is_read?: boolean;
    created_at: string;
    updated_at: string;
}

export interface CreateChatDto {
    job_id?: number;
    message: string;
}

export const chatService = {
    // Get chat history for a specific job
    getJobMessages: (jobId: number) =>
        apiClient<ChatMessage[]>(`/chats/job/${jobId}`),

    // Send a message (can be for a job or general)
    sendMessage: (data: CreateChatDto) =>
        apiClient<ChatMessage>('/chats', {
            method: 'POST',
            body: JSON.stringify(data),
        }),

    // Get general agency chat history
    getGeneralMessages: () =>
        apiClient<ChatMessage[]>('/chats/general'),
};
