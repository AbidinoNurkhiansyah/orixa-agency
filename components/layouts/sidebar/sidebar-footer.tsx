import { LogOut } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { ThemeToggle } from '@/components/shared/theme-toggle';
import { cn } from '@/lib/utils';

interface SidebarFooterProps {
  isOpen: boolean;
  role: string;
  onLogout: () => void;
}

export function SidebarFooter({ isOpen, role, onLogout }: SidebarFooterProps) {
  return (
    <div className="absolute bottom-6 left-0 w-full px-3 space-y-3">
      <div className={cn("transition-all duration-300", !isOpen && "md:flex md:justify-center")}>
         <ThemeToggle />
      </div>
      
      <Separator className="bg-purple-100 dark:bg-purple-900/20" />
      
      <button
        onClick={onLogout}
        className={cn(
          "w-full flex items-center gap-3 px-3 py-3 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all",
          !isOpen && "md:justify-center"
        )}
      >
        <LogOut className="w-5 h-5" />
        <span className={cn("font-medium transition-all duration-300", !isOpen && "md:hidden")}>Keluar</span>
      </button>

      <div className={cn(
        "mt-4 p-3 rounded-2xl bg-gradient-to-br from-purple-50 to-white border border-purple-100 dark:from-purple-900/10 dark:to-transparent dark:border-purple-900/20 transition-all overflow-hidden", 
        !isOpen && "md:hidden"
      )}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-xs font-bold text-primary ring-2 ring-white dark:ring-black">
            A
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-foreground truncate">Administrator</p>
            <p className="text-[10px] text-muted-foreground truncate uppercase font-bold tracking-widest">{role}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
