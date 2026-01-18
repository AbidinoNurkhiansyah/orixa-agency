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
    <div className="flex items-center justify-between mb-8 px-4 pt-6">
      <div className={cn("flex items-center gap-3 overflow-hidden transition-all duration-300", !isOpen && "md:w-0 md:opacity-0")}>
        <Image 
          src={logoImg} 
          alt="Orixa Logo" 
          width={32} 
          height={32} 
          className="rounded-lg shadow-lg shadow-primary/20"
        />
        <span className="text-sm font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent tracking-tighter">
          Orixa Digital Agency
        </span>
      </div>
      <Button 
        variant="ghost" 
        size="icon" 
        onClick={onToggle}
        className="text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-xl"
      >
        <Menu className="w-5 h-5" />
      </Button>
    </div>
  );
}
