'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { toast } from 'sonner';
import { Sidebar } from '@/components/layouts/sidebar';
import { type SidebarItem } from '@/components/layouts/sidebar/sidebar.types';
import { DashboardHeader } from '@/components/layouts/navbar/dashboard-header';
import { LogoutDialog } from '@/components/layouts/sidebar/logout-dialog';
import { useUIStore } from '@/store';
import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface DashboardShellProps {
  children: ReactNode;
  role: 'admin' | 'client' | 'talent';
  items: SidebarItem[];
}

export function DashboardShell({ children, role, items }: DashboardShellProps) {
  const { isSidebarOpen } = useUIStore();
  const router = useRouter();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const handleLogout = async () => {
    try {
      await signOut({ 
        callbackUrl: role === 'admin' ? '/auth/admin' : '/auth/client',
        redirect: true, 
      });
      toast.success('Berhasil keluar sistem. Sampai jumpa!');
    } catch (error) {
      toast.error('Gagal melakukan logout');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/50 dark:bg-[#09090b] flex">
      {/* Sidebar - Fixed on Desktop, Hidden on Mobile until toggled */}
      <Sidebar role={role} items={items} />
      
      {/* Main Content */}
      <main 
        className={cn(
          "flex-1 min-h-screen transition-[margin] duration-300 ease-in-out flex flex-col p-4 gap-4",
          // Desktop: Push content with margin (Sidebar Width + Gaps)
          // Sidebar is floating with m-4, so we need to push content:
          // Open: 256px (w-64) + 16px (left margin) + 16px (gap) = 288px (approx 18rem)
          // Closed: 80px (w-20) + 16px (left margin) + 16px (gap) = 112px (approx 7rem)
          isSidebarOpen ? "md:ml-[17.3rem]" : "md:ml-[6.3rem]",
          "ml-0"
        )}
      >
        <DashboardHeader role={role} onLogout={() => setShowLogoutConfirm(true)} />
        
        <div className="mx-auto w-full max-w-[1600px] flex-1">
          {children}
        </div>
      </main>

      <LogoutDialog 
        isOpen={showLogoutConfirm} 
        onClose={() => setShowLogoutConfirm(false)} 
        onConfirm={handleLogout} 
      />
    </div>
  );
}
