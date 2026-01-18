'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Send, 
  Paperclip, 
  MoreVertical, 
  Search,
  Circle
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ChatMessage } from '@/services/chat-service';

interface ChatInterfaceProps {
  currentUserRole: 'ADMIN' | 'CLIENT';
  otherPartyName: string;
  messages: ChatMessage[];
  onSendMessage: (msg: string) => void;
}

export function ChatInterface({ currentUserRole, otherPartyName, messages, onSendMessage }: ChatInterfaceProps) {
  const [inputText, setInputText] = useState('');

  const handleSend = () => {
    if (!inputText.trim()) return;
    onSendMessage(inputText);
    setInputText('');
  };

  return (
    <Card className="flex flex-col h-[750px] bg-background/40 backdrop-blur-xl border-primary/10 overflow-hidden rounded-[32px] shadow-2xl">
      {/* Chat Header */}
      <div className="p-6 border-b border-primary/5 bg-secondary/5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Avatar className="h-12 w-12 border-2 border-primary/20">
            <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${otherPartyName}`} />
            <AvatarFallback>{otherPartyName[0]}</AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-black text-lg tracking-tight">{otherPartyName}</h3>
            <div className="flex items-center gap-2">
              <Circle className="w-2 h-2 fill-emerald-500 text-emerald-500 animate-pulse" />
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                Online - {currentUserRole === 'ADMIN' ? 'Client Service' : 'Consulting Admin'}
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground hover:bg-primary/10 hover:text-primary">
            <Search className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground hover:bg-primary/10 hover:text-primary">
            <MoreVertical className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Messages Area */}
      <ScrollArea className="flex-1 p-6">
        <div className="space-y-6">
          {messages.map((msg, i) => {
            // Mock sender check - in real app use currentUser.id
            const isMe = (currentUserRole === 'CLIENT' && msg.sender_id === 1) || 
                         (currentUserRole === 'ADMIN' && msg.sender_id === 99);
            
            return (
              <div key={msg.chat_id} className={cn(
                "flex flex-col max-w-[80%] animate-in fade-in slide-in-from-bottom-2",
                isMe ? "ml-auto items-end" : "mr-auto items-start"
              )}>
                <div className={cn(
                  "p-4 rounded-3xl text-sm leading-relaxed",
                  isMe 
                    ? "bg-primary text-white rounded-tr-none shadow-lg shadow-primary/20" 
                    : "bg-secondary text-foreground rounded-tl-none border border-primary/5 shadow-sm"
                )}>
                  {msg.message}
                </div>
                <span className="text-[10px] mt-2 font-black text-muted-foreground uppercase tracking-widest opacity-50">
                  {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            );
          })}
        </div>
      </ScrollArea>

      {/* Input Area */}
      <div className="p-6 bg-secondary/5 border-t border-primary/5">
        <div className="relative flex items-center gap-3">
          <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground hover:bg-primary/10 shrink-0">
            <Paperclip className="w-5 h-5" />
          </Button>
          <div className="relative flex-1">
            <Input 
              placeholder="Tulis pesan konsultasi..." 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="h-14 bg-background border-primary/10 focus:border-primary rounded-2xl pl-6 pr-14 transition-all"
            />
            <Button 
              size="icon" 
              onClick={handleSend}
              className="absolute right-2 top-2 h-10 w-10 bg-primary hover:bg-primary/90 text-white rounded-xl shadow-lg shadow-primary/20"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
