import { LogOut, UserCircle } from 'lucide-react';
import { ThemeToggle } from '@/components/shared/theme-toggle';
import { Button } from '@/components/ui/button';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface UserNavProps {
  role: 'admin' | 'client' | 'talent';
  onLogout: () => void;
}

export function UserNav({ role, onLogout }: UserNavProps) {
  const router = useRouter();

  return (
    <div className="flex items-center gap-4">
      <ThemeToggle />
      
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="relative h-10 w-10 rounded-full bg-primary/10 hover:bg-primary/20 transition-all border border-primary/20">
            <div className="flex items-center justify-center font-bold text-primary">
              {role.charAt(0).toUpperCase()}
            </div>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56 bg-background border border-primary/20 shadow-xl" align="end">
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-medium leading-none">User {role}</p>
              <p className="text-xs leading-none text-muted-foreground uppercase">
                {role} Account
              </p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild className="focus:bg-primary/10 focus:text-primary cursor-pointer transition-colors">
            <Link href={`/${role}/profil`} className="flex w-full items-center">
              <UserCircle className="mr-2 h-4 w-4" />
              <span>Cek Profil Saya</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem 
            className="text-destructive focus:bg-destructive/10 focus:text-destructive cursor-pointer transition-colors"
            onClick={onLogout}
          >
            <LogOut className="mr-2 h-4 w-4" />
            <span>Keluar</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
