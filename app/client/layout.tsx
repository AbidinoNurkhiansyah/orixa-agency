'use client';

import { Sidebar } from '@/components/layouts/sidebar';
import { 
  LayoutDashboard, 
  MessageSquare, 
  Briefcase, 
  CreditCard, 
  UserCircle 
} from 'lucide-react';
import { useUIStore } from '@/store';
import { cn } from '@/lib/utils';

const clientItems = [
  { title: 'Update (Dashboard)', href: '/client/dashboard', icon: LayoutDashboard },
  { title: 'Ajukan Kerja Sama', href: '/client/ajukan-kerjasama', icon: MessageSquare },
  { title: 'Job Saya', href: '/client/job-saya', icon: Briefcase },
  { title: 'Invoice & Payment', href: '/client/invoice-payment', icon: CreditCard },
  { title: 'Profil Client', href: '/client/profil', icon: UserCircle },
];

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const { isSidebarOpen } = useUIStore();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Sidebar role="client" items={clientItems} />
      <main className={cn(
        "transition-all duration-300 min-h-screen p-4 md:p-8",
        isSidebarOpen ? "pl-64" : "pl-20"
      )}>
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
