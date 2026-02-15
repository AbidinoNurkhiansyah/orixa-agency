'use client';

import { useState } from 'react';
import { ChatInterface } from '@/features/chat/components/chat-interface';
import { ChatMessage } from '@/services/chat-service';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Search, Filter, MessageCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

const mockConversations = [
  { id: 1, name: "PT Digital Nusantara", lastMsg: "Estimasi penaltinya berapa ya?", time: "10:30", unread: 1 },
  { id: 2, name: "Brand Global Corp", lastMsg: "Terima kasih infonya min.", time: "Yesterday", unread: 0 },
  { id: 3, name: "Creative Studio", lastMsg: "Siap, segera diupdate.", time: "Jan 14", unread: 0 },
];

export default function AdminMonitoringChatPage() {
  const [activeSession, setActiveSession] = useState(mockConversations[0]);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      chat_id: 1,
      sender_id: 99,
      receiver_id: 1,
      message: "Halo! Saya Admin Orixa. Ada yang bisa kami bantu mengenai campaign Summer Collection Anda?",
      is_read: true,
      created_at: new Date(Date.now() - 3600000).toISOString(),
      updated_at: new Date(Date.now() - 3600000).toISOString()
    },
    {
      chat_id: 2,
      sender_id: 1,
      receiver_id: 99,
      message: "Halo Min. Saya mau tanya, apakah bisa ganti talent di tengah jalan kalau kontraknya sudah jalan 50%?",
      is_read: true,
      created_at: new Date(Date.now() - 1800000).toISOString(),
      updated_at: new Date(Date.now() - 1800000).toISOString()
    },
    {
      chat_id: 3,
      sender_id: 99,
      receiver_id: 1,
      message: "Bisa kak, namun akan ada biaya penalti sesuai klausul kontrak poin 3.5. Mau saya bantu hitungkan estimasinya?",
      is_read: false,
      created_at: new Date(Date.now() - 600000).toISOString(),
      updated_at: new Date(Date.now() - 600000).toISOString()
    }
  ]);

  const handleSendMessage = (text: string) => {
    const newMsg: ChatMessage = {
      chat_id: Date.now(),
      sender_id: 99, // Admin
      receiver_id: activeSession.id,
      message: text,
      is_read: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    setMessages([...messages, newMsg]);
  };

  return (
    <div className="flex h-[800px] bg-background/40 backdrop-blur-xl border border-primary/10 rounded-[32px] overflow-hidden shadow-2xl">
      {/* Sidebar Conversations */}
      <div className="w-80 border-r border-primary/5 flex flex-col bg-secondary/5">
        <div className="p-6 border-b border-primary/5">
           <h2 className="text-xl font-black mb-4 flex items-center gap-3">
              Chats <MessageCircle className="w-5 h-5 text-primary" />
           </h2>
           <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Cari client..." className="pl-10 bg-background border-primary/5 h-10 rounded-xl" />
           </div>
        </div>
        <ScrollArea className="flex-1">
           <div className="p-3 space-y-2">
              {mockConversations.map((conv) => (
                <div 
                  key={conv.id}
                  onClick={() => setActiveSession(conv)}
                  className={cn(
                    "p-4 rounded-2xl cursor-pointer transition-all flex items-center gap-3",
                    activeSession.id === conv.id ? "bg-primary text-white shadow-lg shadow-primary/20" : "hover:bg-primary/5"
                  )}
                >
                  <Avatar className="h-10 w-10 border border-white/10">
                    <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${conv.name}`} />
                    <AvatarFallback>{conv.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-1">
                       <p className="text-xs font-black truncate">{conv.name}</p>
                       <span className={cn("text-[9px] font-bold", activeSession.id === conv.id ? "text-white/60" : "text-muted-foreground")}>{conv.time}</span>
                    </div>
                    <p className={cn("text-[10px] truncate", activeSession.id === conv.id ? "text-white/80" : "text-muted-foreground")}>{conv.lastMsg}</p>
                  </div>
                  {conv.unread > 0 && activeSession.id !== conv.id && (
                    <div className="w-4 h-4 rounded-full bg-primary flex items-center justify-center text-[8px] font-black text-white">
                       {conv.unread}
                    </div>
                  )}
                </div>
              ))}
           </div>
        </ScrollArea>
      </div>

      {/* Chat View */}
      <div className="flex-1">
         <ChatInterface 
           currentUserRole="ADMIN"
           currentUserId={99}
           otherPartyName={activeSession.name}
           messages={messages}
           onSendMessage={handleSendMessage}
         />
      </div>
    </div>
  );
}
