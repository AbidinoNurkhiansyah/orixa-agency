'use client';

import { Sidebar } from '@/components/layouts/sidebar';
import { 
  LayoutDashboard, 
  Layers, 
  FileText, 
  Download, 
  Upload, 
  MessageCircle 
} from 'lucide-react';
import { useUIStore } from '@/store';
import { cn } from '@/lib/utils';

const adminItems = [
  { title: 'Timeline (Pengaturan)', href: '/admin/dashboard', icon: LayoutDashboard },
  { title: 'Semua Job', href: '/admin/semua-job', icon: Layers },
  { title: 'Kontrak', href: '/admin/kontrak', icon: FileText },
  { title: 'Payment Masuk', href: '/admin/payment-masuk', icon: Download },
  { title: 'Payment Talent', href: '/admin/payment-talent', icon: Upload },
  { title: 'Monitoring WhatsApp', href: '/admin/monitoring-whatsapp', icon: MessageCircle },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { isSidebarOpen } = useUIStore();

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      {/* Sidebar - Fixed on Desktop, Hidden on Mobile until toggled */}
      <Sidebar role="admin" items={adminItems} />
      
      {/* Main Content */}
      <main 
        className={cn(
          "flex-1 min-h-screen transition-all duration-300 ease-in-out",
          // Desktop: Push content with margin
          isSidebarOpen ? "md:ml-64" : "md:ml-20",
          // Mobile: No margin (sidebar overlays)
          "ml-0"
        )}
      >
        <div className="p-4 md:p-8 max-w-[1600px] mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
