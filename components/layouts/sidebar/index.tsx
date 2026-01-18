'use client';

import { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { useUIStore } from '@/store';
import { SidebarHeader } from './sidebar-header';
import { SidebarNav } from './sidebar-nav';
import { SidebarFooter } from './sidebar-footer';
import { LogoutDialog } from './logout-dialog';
import { type SidebarItem } from './sidebar.types';

interface SidebarProps {
  role: 'client' | 'talent' | 'admin';
  items: SidebarItem[];
}

export function Sidebar({ role, items }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { isSidebarOpen, toggleSidebar } = useUIStore();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const handleLogout = async () => {
    try {
      await signOut({ 
        redirect: false, 
      });
      toast.success('Berhasil keluar sistem. Sampai jumpa!');
      router.push(role === 'admin' ? '/auth/admin' : '/auth/client');
    } catch (error) {
      toast.error('Gagal melakukan logout');
    }
  };

  return (
    <>
      <div 
        className={cn(
          "fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden transition-opacity duration-300",
          isSidebarOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={toggleSidebar}
      />

      <aside 
        className={cn(
          "fixed left-0 top-0 z-50 h-screen transition-all duration-300 border-r shadow-2xl overflow-hidden flex flex-col",
          "bg-white/90 backdrop-blur-xl border-purple-100",
          "dark:bg-[#0f0f16] dark:border-purple-900/20",
          isSidebarOpen ? "w-64 translate-x-0" : "w-64 -translate-x-full md:translate-x-0 md:w-20"
        )}
      >
        <SidebarHeader isOpen={isSidebarOpen} onToggle={toggleSidebar} />
        
        <SidebarNav 
          items={items} 
          currentPath={pathname} 
          isOpen={isSidebarOpen} 
        />

        <SidebarFooter 
          isOpen={isSidebarOpen} 
          role={role} 
          onLogout={() => setShowLogoutConfirm(true)} 
        />
      </aside>

      <LogoutDialog 
        isOpen={showLogoutConfirm} 
        onClose={() => setShowLogoutConfirm(false)} 
        onConfirm={handleLogout} 
      />
    </>
  );
}
