import { SidebarItem } from './sidebar-item';
import { type SidebarItem as SidebarItemType } from './sidebar.types';

interface SidebarNavProps {
  items: SidebarItemType[];
  currentPath: string;
  isOpen: boolean;
}

export function SidebarNav({ items, currentPath, isOpen }: SidebarNavProps) {
  return (
    <div className="space-y-1.5 px-3">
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
