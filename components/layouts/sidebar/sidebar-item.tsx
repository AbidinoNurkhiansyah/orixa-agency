import Link from 'next/link';
import { cn } from '@/lib/utils';
import { useUIStore } from '@/store';
import { type SidebarItem as SidebarItemType } from './sidebar.types';

interface SidebarItemProps {
  item: SidebarItemType;
  isActive: boolean;
  isOpen: boolean;
}

export function SidebarItem({ item, isActive, isOpen }: SidebarItemProps) {
  const { setSidebarOpen } = useUIStore();

  return (
    <Link
      href={item.href}
      onClick={() => {
        if (window.innerWidth < 768) {
          setSidebarOpen(false);
        }
      }}
      className={cn(
        "flex items-center transition-[gap,padding,margin,width,height,transform,opacity] duration-300 group relative overflow-hidden",
        isOpen 
          ? "gap-3 px-3 py-3 rounded-xl mx-3" 
          : "justify-center h-12 w-12 mx-auto rounded-xl",
        isActive 
          ? "bg-primary text-white shadow-lg shadow-primary/25" 
          : "text-muted-foreground hover:text-primary hover:bg-purple-50 dark:hover:bg-purple-900/10"
      )}
    >
      <item.icon className={cn("w-5 h-5 min-w-[20px] transition-colors", isActive ? "text-white" : "group-hover:text-primary")} />
      <span className={cn(
        "font-medium whitespace-nowrap transition-all duration-300", 
        !isOpen && "opacity-0 w-0 hidden"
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
