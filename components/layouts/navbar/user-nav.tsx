"use client"

import { LogOut, UserCircle, Settings, Mail, Shield, User } from 'lucide-react';
import { ThemeToggle } from '@/components/shared/theme-toggle';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';

interface UserNavProps {
  role: 'admin' | 'client' | 'talent';
  onLogout: () => void;
}

export function UserNav({ role, onLogout }: UserNavProps) {
  return (
    <div className="flex items-center gap-3">
      <ThemeToggle />
      
      {/* Profile Modal Trigger */}
      <Dialog>
        <DialogTrigger asChild>
          <Button 
            variant="ghost" 
            className="relative h-10 w-10 rounded-full bg-primary/10 hover:bg-primary/20 transition-all border border-primary/20 p-0 overflow-hidden"
          >
            <div className="flex items-center justify-center font-bold text-primary w-full h-full">
              {role.charAt(0).toUpperCase()}
            </div>
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px] rounded-3xl">
          <DialogHeader className="flex flex-col items-center pt-4">
            <div className="h-20 w-20 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center border-4 border-background shadow-xl mb-4">
              <span className="text-3xl font-black text-primary">
                {role.charAt(0).toUpperCase()}
              </span>
            </div>
            <DialogTitle className="text-2xl font-bold capitalize">Detail Profil {role}</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Informasi akun Anda di Orixa Digital Agency
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="flex items-center gap-4 p-3 rounded-2xl bg-muted/50 border border-border/50">
              <div className="h-10 w-10 rounded-xl bg-background flex items-center justify-center shadow-sm">
                <User className="h-5 w-5 text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Username</span>
                <span className="font-semibold capitalize">User {role}</span>
              </div>
            </div>

            <div className="flex items-center gap-4 p-3 rounded-2xl bg-muted/50 border border-border/50">
              <div className="h-10 w-10 rounded-xl bg-background flex items-center justify-center shadow-sm">
                <Shield className="h-5 w-5 text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Role Akses</span>
                <span className="font-semibold capitalize text-primary">{role} Account</span>
              </div>
            </div>

            <div className="flex items-center gap-4 p-3 rounded-2xl bg-muted/50 border border-border/50">
              <div className="h-10 w-10 rounded-xl bg-background flex items-center justify-center shadow-sm">
                <Mail className="h-5 w-5 text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Email</span>
                <span className="font-semibold lowercase">user.{role}@orixa.id</span>
              </div>
            </div>
          </div>

          <Separator className="bg-border/50" />

          <div className="flex justify-center pt-2">
            <Button variant="outline" className="w-full rounded-xl border-primary/20 hover:bg-primary/5 hover:text-primary transition-all">
              <Settings className="mr-2 h-4 w-4" />
              Pengaturan Akun
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Direct Logout Button */}
      <Button 
        variant="destructive" 
        size="icon"
        onClick={onLogout}
        className="h-10 w-10 rounded-xl shadow-lg shadow-destructive/20 hover:scale-105 active:scale-95 transition-all"
        title="Keluar"
      >
        <LogOut className="h-5 w-5" />
      </Button>
    </div>
  );
}
