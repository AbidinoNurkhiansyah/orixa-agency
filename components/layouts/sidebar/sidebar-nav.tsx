import { SidebarItem } from './sidebar-item';
import { type SidebarItem as SidebarItemType } from './sidebar.types';
import { cn } from '@/lib/utils';

interface SidebarNavProps {
  items: SidebarItemType[];
  currentPath: string;
  isOpen: boolean;
}

export function SidebarNav({ items, currentPath, isOpen }: SidebarNavProps) {
  return (
    <div className={cn("space-y-1.5", isOpen ? "px-3" : "px-0")}>
      {items.map((item) => (
        <SidebarItem
          key={item.href}
          item={item}
          isActive={currentPath.startsWith(item.href)}
          isOpen={isOpen}
        />
      ))}
    </div>
  );
}
