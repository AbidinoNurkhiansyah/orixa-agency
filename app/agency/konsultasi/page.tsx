'use client';

import { useState } from 'react';
import { ChatInterface } from '@/features/chat/components/chat-interface';
import { ChatMessage } from '@/services/chat-service';
import { 
  Sparkles, 
  HelpCircle, 
  Clock, 
  ShieldCheck 
} from 'lucide-react';

const mockMessages: ChatMessage[] = [
  {
    chat_id: 1,
    sender_id: 99, // Admin
    receiver_id: 1, // Client
    message: "Halo! Saya Admin Orixa. Ada yang bisa kami bantu mengenai campaign Summer Collection Anda?",
    is_read: true,
    created_at: new Date(Date.now() - 3600000).toISOString(),
    updated_at: new Date(Date.now() - 3600000).toISOString()
  },
  {
    chat_id: 2,
    sender_id: 1, // Client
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
];

export default function AgencyChatPage() {
  const [messages, setMessages] = useState(mockMessages);

  const handleSendMessage = (text: string) => {
    const newMsg: ChatMessage = {
      chat_id: Date.now(),
      sender_id: 1, // User as Client
      receiver_id: 99,
      message: text,
      is_read: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    setMessages([...messages, newMsg]);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Sidebar Info */}
      <div className="lg:col-span-4 space-y-6">
        <div className="p-8 rounded-[40px] bg-primary text-white shadow-2xl relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
          <h2 className="text-3xl font-black mb-4 flex items-center gap-3">
             Konsultasi <Sparkles className="w-6 h-6" />
          </h2>
          <p className="text-white/80 text-sm leading-relaxed mb-6">
            Punya kendala atau ingin diskusi strategi campaign? Admin kami siap membantu Anda 24/7.
          </p>
          <div className="space-y-3">
            <InfoBox icon={ShieldCheck} text="Kerahasiaan data terjamin" />
            <InfoBox icon={Clock} text="Respon rata-rata < 15 menit" />
          </div>
        </div>

        <div className="p-6 rounded-[32px] bg-secondary/5 border border-primary/10">
           <h3 className="font-bold flex items-center gap-2 mb-4">
              <HelpCircle className="w-4 h-4 text-primary" /> FAQ Cepat
           </h3>
           <div className="space-y-4">
              {['Cara Ganti Talent', 'Masalah Pembayaran', 'Revisi Kontrak'].map((t) => (
                <button key={t} className="w-full text-left p-3 rounded-xl bg-background border border-primary/5 text-xs font-bold hover:border-primary/20 transition-all">
                   {t}
                </button>
              ))}
           </div>
        </div>
      </div>

      {/* Chat Interface */}
      <div className="lg:col-span-8">
        <ChatInterface 
          currentUserRole="AGENCY"
          currentUserId={1}
          otherPartyName="Orixa Admin Support"
          messages={messages}
          onSendMessage={handleSendMessage}
        />
      </div>
    </div>
  );
}

function InfoBox({ icon: Icon, text }: { icon: any; text: string }) {
  return (
    <div className="flex items-center gap-3 bg-white/10 p-3 rounded-2xl">
       <Icon className="w-4 h-4 text-white" />
       <span className="text-[10px] font-black uppercase tracking-widest">{text}</span>
    </div>
  );
}
