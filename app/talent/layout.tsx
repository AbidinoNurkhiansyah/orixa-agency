'use client';

import { Sidebar } from '@/components/layouts/sidebar';
import { 
  LayoutDashboard, 
  Search, 
  Briefcase, 
  UserCircle,
  Wallet
} from 'lucide-react';
import { useUIStore } from '@/store';
import { cn } from '@/lib/utils';

const talentItems = [
  { title: 'Update (Dashboard)', href: '/talent/dashboard', icon: LayoutDashboard },
  { title: 'Job Tersedia', href: '/talent/job-tersedia', icon: Search },
  { title: 'Job Saya', href: '/talent/job-saya', icon: Briefcase },
  { title: 'Wallet & Payout', href: '/talent/wallet', icon: Wallet },
  { title: 'Profil Talent', href: '/talent/profil', icon: UserCircle },
];

export default function TalentLayout({ children }: { children: React.ReactNode }) {
  const { isSidebarOpen } = useUIStore();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Sidebar role="talent" items={talentItems} />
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
