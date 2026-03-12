"use client"

import { useState, useEffect } from "react";
import { LogOut, UserCircle, Settings, Mail, Shield, User, Building2, Phone, MapPin, Instagram, Briefcase, FileText } from 'lucide-react';
import { ThemeToggle } from '@/components/shared/theme-toggle';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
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
  role: 'admin' | 'client' | 'talent' | 'agency' | 'pic';
  onLogout: () => void;
}

export function UserNav({ role, onLogout }: UserNavProps) {
  const { data: session } = useSession();
  const [mounted, setMounted] = useState(false);
  const user = session?.user;

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;
  
  // Get initial from name or email
  const userInitial = user?.name?.charAt(0).toUpperCase() || role.charAt(0).toUpperCase();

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
        <DialogContent className="sm:max-w-[425px] md:max-w-[600px] rounded-[32px] overflow-hidden p-0 border-none shadow-2xl bg-white dark:bg-[#0f1117]">
          {/* Header Background - Extra Compact */}
          <div className="h-28 bg-gradient-to-b from-[#fdf2ff] to-white dark:from-[#2a1a3a] dark:to-[#0f1117] relative flex flex-col items-center justify-center">
             {/* Avatar Floating */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 mt-4">
               <div className="relative h-16 w-16 rounded-full bg-white dark:bg-[#1a1c23] flex items-center justify-center shadow-xl border-[4px] border-white dark:border-[#0f1117]">
                 <span className="text-2xl font-black text-purple-600 dark:text-purple-400">
                   {userInitial}
                 </span>
               </div>
             </div>
          </div>

          <div className="px-6 pb-6 pt-6">
            <div className="text-center mb-5">
              <DialogTitle className="text-xl md:text-2xl font-black tracking-tight text-slate-800 dark:text-white">Detail Profil {role === 'client' || role === 'agency' ? 'Agency' : (role === 'pic' ? 'PIC' : role)}</DialogTitle>
              <DialogDescription className="text-slate-500 dark:text-slate-400 font-medium text-[11px] mt-0.5">
                Informasi akun Anda di Orixa Digital Agency
              </DialogDescription>
            </div>
          
            {/* Grid with adjusted gaps: wider horizontally, tighter vertically */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 mb-6">
              <div className="flex items-center gap-3 p-3 rounded-[20px] bg-white dark:bg-[#1a1c23] border border-slate-100 dark:border-white/5 shadow-sm">
                <div className="h-9 w-9 rounded-xl bg-slate-50 dark:bg-white/5 flex items-center justify-center border border-slate-100 dark:border-white/10 flex-shrink-0">
                  <User className="h-4 w-4 text-pink-500" />
                </div>
                <div className="flex flex-col overflow-hidden">
                  <span className="text-[8px] text-slate-400 font-bold uppercase tracking-widest">Username</span>
                  <span className="font-bold text-slate-700 dark:text-slate-200 capitalize truncate text-[11px]">{user?.name || `User ${role}`}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-[20px] bg-white dark:bg-[#1a1c23] border border-slate-100 dark:border-white/5 shadow-sm">
                <div className="h-9 w-9 rounded-xl bg-slate-50 dark:bg-white/5 flex items-center justify-center border border-slate-100 dark:border-white/10 flex-shrink-0">
                  <Shield className="h-4 w-4 text-purple-500" />
                </div>
                <div className="flex flex-col overflow-hidden">
                  <span className="text-[8px] text-slate-400 font-bold uppercase tracking-widest">Role Akses</span>
                  <span className="font-bold text-purple-600 dark:text-purple-400 capitalize truncate text-[11px]">{role} Account</span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-[20px] bg-white dark:bg-[#1a1c23] border border-slate-100 dark:border-white/5 shadow-sm md:col-span-2">
                <div className="h-9 w-9 rounded-xl bg-slate-50 dark:bg-white/5 flex items-center justify-center border border-slate-100 dark:border-white/10 flex-shrink-0">
                  <Mail className="h-4 w-4 text-pink-500" />
                </div>
                <div className="flex flex-col overflow-hidden">
                  <span className="text-[8px] text-slate-400 font-bold uppercase tracking-widest">Email</span>
                  <span className="font-bold text-slate-700 dark:text-slate-200 lowercase truncate text-[11px]">{user?.email || `user.${role}@orixa.id`}</span>
                </div>
              </div>

              { (role === 'client' || role === 'agency') && (user as any)?.client_profile && (
                <>
                  <div className="flex items-center gap-3 p-3 rounded-[20px] bg-white dark:bg-[#1a1c23] border border-slate-100 dark:border-white/5 shadow-sm md:col-span-2">
                    <div className="h-9 w-9 rounded-xl bg-slate-50 dark:bg-white/5 flex items-center justify-center border border-slate-100 dark:border-white/10 flex-shrink-0">
                      <Building2 className="h-4 w-4 text-purple-500" />
                    </div>
                    <div className="flex flex-col overflow-hidden">
                      <span className="text-[8px] text-slate-400 font-bold uppercase tracking-widest">Nama Perusahaan & Brand</span>
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-700 dark:text-slate-200 truncate text-[11px]">{(user as any).client_profile.company_name}</span>
                        {(user as any).client_profile.brand_name && (
                          <span className="text-[10px] text-purple-500 font-medium italic">{(user as any).client_profile.brand_name}</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-[20px] bg-white dark:bg-[#1a1c23] border border-slate-100 dark:border-white/5 shadow-sm">
                    <div className="h-9 w-9 rounded-xl bg-slate-50 dark:bg-white/5 flex items-center justify-center border border-slate-100 dark:border-white/10 flex-shrink-0">
                      <User className="h-4 w-4 text-pink-500" />
                    </div>
                    <div className="flex flex-col overflow-hidden">
                      <span className="text-[8px] text-slate-400 font-bold uppercase tracking-widest">PIC</span>
                      <span className="font-bold text-slate-700 dark:text-slate-200 truncate text-[11px]">{(user as any).client_profile.pic_name}</span>
                      {(user as any).client_profile.pic_role && (
                        <span className="text-[9px] text-slate-400">{(user as any).client_profile.pic_role}</span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-[20px] bg-white dark:bg-[#1a1c23] border border-slate-100 dark:border-white/5 shadow-sm">
                    <div className="h-9 w-9 rounded-xl bg-slate-50 dark:bg-white/5 flex items-center justify-center border border-slate-100 dark:border-white/10 flex-shrink-0">
                      <Instagram className="h-4 w-4 text-purple-500" />
                    </div>
                    <div className="flex flex-col overflow-hidden">
                      <span className="text-[8px] text-slate-400 font-bold uppercase tracking-widest">Instagram</span>
                      <span className="font-bold text-slate-700 dark:text-slate-200 truncate text-[11px]">
                        {(user as any).client_profile.instagram_link ? (
                          <a href={(user as any).client_profile.instagram_link} target="_blank" rel="noopener noreferrer" className="text-purple-500 hover:underline">
                            @{ (user as any).client_profile.instagram_link.split('/').filter(Boolean).pop() }
                          </a>
                        ) : '-'}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-[20px] bg-white dark:bg-[#1a1c23] border border-slate-100 dark:border-white/5 shadow-sm">
                    <div className="h-9 w-9 rounded-xl bg-slate-50 dark:bg-white/5 flex items-center justify-center border border-slate-100 dark:border-white/10 flex-shrink-0">
                      <Phone className="h-4 w-4 text-pink-500" />
                    </div>
                    <div className="flex flex-col overflow-hidden">
                      <span className="text-[8px] text-slate-400 font-bold uppercase tracking-widest">No. Telepon</span>
                      <span className="font-bold text-slate-700 dark:text-slate-200 truncate text-[11px]">{(user as any).client_profile.phone}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-[20px] bg-white dark:bg-[#1a1c23] border border-slate-100 dark:border-white/5 shadow-sm">
                    <div className="h-9 w-9 rounded-xl bg-slate-50 dark:bg-white/5 flex items-center justify-center border border-slate-100 dark:border-white/10 flex-shrink-0">
                      <MapPin className="h-4 w-4 text-purple-500" />
                    </div>
                    <div className="flex flex-col overflow-hidden">
                      <span className="text-[8px] text-slate-400 font-bold uppercase tracking-widest">Alamat</span>
                      <span className="font-bold text-slate-700 dark:text-slate-200 truncate text-[11px]">{(user as any).client_profile.address || '-'}</span>
                    </div>
                  </div>

                  {(user as any).client_profile.description && (
                    <div className="flex gap-3 p-3 rounded-[20px] bg-white dark:bg-[#1a1c23] border border-slate-100 dark:border-white/5 shadow-sm md:col-span-2">
                       <div className="h-9 w-9 rounded-xl bg-slate-50 dark:bg-white/5 flex items-center justify-center border border-slate-100 dark:border-white/10 flex-shrink-0">
                        <FileText className="h-4 w-4 text-slate-400" />
                      </div>
                      <div className="flex flex-col overflow-hidden">
                        <span className="text-[8px] text-slate-400 font-bold uppercase tracking-widest">Deskripsi Bisnis</span>
                        <span className="text-slate-600 dark:text-slate-400 text-[10px] leading-relaxed mt-1 italic">
                          "{(user as any).client_profile.description}"
                        </span>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-slate-50 dark:border-white/5">
              <Link href={`/${role === 'pic' ? 'agency' : role}/profile`} className="flex-1">
                <Button variant="outline" className="w-full h-10 rounded-xl border-slate-100 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5 transition-all font-black text-[10px] uppercase tracking-widest text-slate-600 dark:text-slate-300">
                  <Settings className="mr-2 h-4 w-4" />
                  Pengaturan
                </Button>
              </Link>
              <Button onClick={onLogout} variant="destructive" className="flex-1 h-10 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-red-500/10 bg-[#ff4d4d] hover:bg-[#ff3333] border-none">
                <LogOut className="mr-2 h-4 w-4" />
                Keluar Sesi
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Direct Logout Button */}
      <Button 
        variant="destructive" 
        size="icon"
        onClick={onLogout}
        className="h-10 w-10 rounded-xl shadow-lg shadow-destructive/20 hover:scale-105 active:scale-95 transition-all cursor-pointer"
        title="Keluar"
      >
        <LogOut className="h-5 w-5" />
      </Button>
    </div>
  );
}
