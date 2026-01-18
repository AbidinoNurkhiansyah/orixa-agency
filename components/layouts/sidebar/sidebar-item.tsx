import Link from 'next/link';
import { cn } from '@/lib/utils';
import { type SidebarItem as SidebarItemType } from './sidebar.types';

interface SidebarItemProps {
  item: SidebarItemType;
  isActive: boolean;
  isOpen: boolean;
}

export function SidebarItem({ item, isActive, isOpen }: SidebarItemProps) {
  return (
    <Link
      href={item.href}
      className={cn(
        "flex items-center gap-3 px-3 py-3 rounded-xl transition-all group relative overflow-hidden",
        isActive 
          ? "bg-primary text-white shadow-lg shadow-primary/25" 
          : "text-muted-foreground hover:text-primary hover:bg-purple-50 dark:hover:bg-purple-900/10"
      )}
    >
      <item.icon className={cn("w-5 h-5 min-w-[20px] transition-colors", isActive ? "text-white" : "group-hover:text-primary")} />
      <span className={cn(
        "font-medium whitespace-nowrap transition-all duration-300", 
        !isOpen && "md:opacity-0 md:w-0 md:hidden"
      )}>
        {item.title}
      </span>
      
      {/* Active Indicator for Collapsed Mode */}
      {!isOpen && isActive && (
         <div className="absolute inset-0 bg-primary/10 md:block hidden" />
      )}
    </Link>
  );
}
