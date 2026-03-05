'use client';

import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useUIStore } from '@/store';
import { SidebarHeader } from './sidebar-header';
import { SidebarNav } from './sidebar-nav';

import { type SidebarItem } from './sidebar.types';

interface SidebarProps {
  role: 'client' | 'talent' | 'admin' | 'agency' | 'pic';
  items: SidebarItem[];
}

export function Sidebar({ role, items }: SidebarProps) {
  const pathname = usePathname();
  const { isSidebarOpen, toggleSidebar } = useUIStore();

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
        data-role={role}
        className={cn(
          "fixed left-4 top-4 z-50 h-[calc(100vh-2rem)] transition-[width,transform] duration-300 shadow-xl overflow-hidden flex flex-col rounded-2xl border",
          "bg-white/80 backdrop-blur-xl border-white/20",
          "dark:bg-[#12121a]/90 dark:border-white/5",
          isSidebarOpen ? "w-64 translate-x-0 cursor-pointer" : "w-64 -translate-x-[110%] md:translate-x-0 md:w-20"
        )}
      >
        <SidebarHeader isOpen={isSidebarOpen} onToggle={toggleSidebar} role={role} />
        
        <SidebarNav 
          items={items} 
          currentPath={pathname} 
          isOpen={isSidebarOpen} 
        />


      </aside>
    </>
  );
}
