import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';
import { cn } from '@/lib/utils';
import logoImg from '@/assets/images/orixa-logo.png';

interface SidebarHeaderProps {
  isOpen: boolean;
  onToggle: () => void;
}

export function SidebarHeader({ isOpen, onToggle }: SidebarHeaderProps) {
  return (
    <div className={cn(
      "flex items-center transition-[padding,margin] duration-300 ease-in-out", 
      isOpen ? "flex-row justify-between px-6 mb-6 pt-6" : "flex-row justify-center mb-6 pt-6"
    )}>
      <div className={cn(
        "flex items-center gap-3 transition-all duration-300",
        !isOpen && "hidden md:hidden"
      )}>
        <Image 
          src={logoImg} 
          alt="Orixa Logo" 
          width={32} 
          height={32} 
          className="rounded-lg shadow-lg shadow-primary/20 shrink-0"
        />
        <span className={cn(
          "text-sm font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent tracking-tighter whitespace-nowrap transition-all duration-300",
          isOpen ? "w-auto opacity-100 translate-x-0" : "w-0 opacity-0 -translate-x-4 overflow-hidden"
        )}>
          Orixa Digital Agency
        </span>
      </div>
      <Button 
        variant="ghost" 
        size="icon" 
        onClick={onToggle}
        className={cn(
          "text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-xl shrink-0 transition-all",
          isOpen ? "w-9 h-9" : "w-12 h-12"
        )}
      >
        <Menu className={cn("transition-all", isOpen ? "w-5 h-5" : "w-6 h-6")} />
      </Button>
    </div>
  );
}
