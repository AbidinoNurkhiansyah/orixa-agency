'use client';

import * as React from 'react';
import { use } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminService } from '@/services/admin-service';
import { chatService } from '@/services/chat-service';
import { ChatInterface } from '@/features/chat/components/chat-interface';
import { Loader2, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { toast } from 'sonner';

export default function AdminJobChatPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: jobIdStr } = use(params);
  const jobId = parseInt(jobIdStr);
  const queryClient = useQueryClient();
  const { data: session } = useSession();
  const currentUserId = (session?.user as any)?.id ? parseInt((session?.user as any)?.id) : undefined;

  // Fetch Job details to get client name
  const { data: job, isLoading: jobLoading } = useQuery({
    queryKey: ['admin-job', jobId],
    queryFn: () => adminService.getJobById(jobId),
  });

  // Fetch Chat messages
  const { data: messages, isLoading: messagesLoading } = useQuery({
    queryKey: ['job-chats', jobId],
    queryFn: () => chatService.getJobMessages(jobId),
    refetchInterval: 5000, // Poll every 5 seconds for new messages
  });

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: (message: string) => chatService.sendMessage({ job_id: jobId, message }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['job-chats', jobId] });
    },
    onError: (error: any) => {
      toast.error(error.message || "Gagal mengirim pesan");
    }
  });

  if (jobLoading || messagesLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[600px] gap-4">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
        <p className="text-slate-500 font-bold animate-pulse">Mempersiapkan ruang chat...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href={`/admin/semua-job`}>
            <Button variant="outline" size="icon" className="rounded-full">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Chat Room Client</h1>
            <p className="text-sm text-muted-foreground">
              Konsultasi aktif untuk project: <span className="font-bold text-primary">{job?.title}</span>
            </p>
          </div>
        </div>
      </div>

      <ChatInterface 
        currentUserRole="ADMIN"
        currentUserId={currentUserId}
        otherPartyName={job?.client?.username || 'Client'}
        messages={messages || []}
        onSendMessage={(msg) => sendMessageMutation.mutate(msg)}
      />
    </div>
  );
}
