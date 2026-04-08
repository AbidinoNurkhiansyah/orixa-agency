import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useUIStore } from '@/store';
import { UserNav } from './user-nav';

interface DashboardHeaderProps {
  role: 'admin' | 'client' | 'talent' | 'agency' | 'pic';
  onLogout: () => void;
}

export function DashboardHeader({ role, onLogout }: DashboardHeaderProps) {
  const { toggleSidebar } = useUIStore();

  return (
    <header className="sticky top-4 z-30 bg-white dark:bg-[#12121a] shadow-md backdrop-blur-sm rounded-2xl border border-white/20 dark:border-white/5">
      <div className="flex h-16 items-center justify-between px-4 md:px-6">
        <Button 
          variant="ghost" 
          size="icon" 
          className="md:hidden text-muted-foreground hover:text-primary transition-colors"
          onClick={toggleSidebar}
        >
          <Menu className="h-6 w-6" />
        </Button>

        <div className="flex items-center gap-4 ml-auto">
          <UserNav role={role} onLogout={onLogout} />
        </div>
      </div>
    </header>
  );
}
