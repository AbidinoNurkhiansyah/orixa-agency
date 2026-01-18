import { apiClient } from './api-client';

export interface ChatMessage {
    chat_id: number;
    sender_id: number;
    receiver_id: number;
    message: string;
    is_read: boolean;
    created_at: string;
}

export const chatService = {
    getMessages: (otherUserId: number) =>
        apiClient<ChatMessage[]>(`/chat/${otherUserId}`),

    sendMessage: (receiverId: number, message: string) =>
        apiClient<ChatMessage>('/chat', {
            method: 'POST',
            body: JSON.stringify({ receiverId, message }),
        }),

    getConversations: () =>
        apiClient<any[]>('/chat/conversations'),
};
