'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { ShieldAlert, Lock, Mail, ArrowRight, Shield, Activity, Eye, EyeOff } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import logoImg from '@/assets/images/orixa-logo.png';
import { signIn } from 'next-auth/react';
import { toast } from 'sonner';

const adminLoginSchema = z.object({
  email: z.string().email({ message: 'Email tidak valid' }),
  password: z.string().min(8, { message: 'Password minimal 8 karakter' }),
});

type AdminLoginFormValues = z.infer<typeof adminLoginSchema>;

export function AdminLoginForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<AdminLoginFormValues>({
    resolver: zodResolver(adminLoginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  async function onSubmit(values: AdminLoginFormValues) {
    setIsLoading(true);
    
    try {
      const result = await signIn('credentials', {
        email: values.email,
        password: values.password,
        redirect: false,
      });

      if (result?.error) {
        toast.error('Login gagal! Periksa email dan password.');
        setIsLoading(false);
      } else {
        toast.success('Login berhasil! Mengalihkan...');
        router.replace('/admin/dashboard');
      }
    } catch (error) {
      toast.error('Terjadi kesalahan pada sistem.');
      setIsLoading(false);
    }
  }

  return (
    <div className="grid lg:grid-cols-2 min-h-screen max-h-screen overflow-hidden">
      {/* Left Panel - Security Branding */}
      <div className="hidden lg:flex flex-col justify-between p-12 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" />
        <div className="absolute top-20 right-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        
        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-3 group">
            <Image src={logoImg} alt="Orixa" width={48} height={48} className="group-hover:scale-110 transition-transform" />
            <span className="text-2xl font-bold">Orixa Digital Agency</span>
          </Link>
        </div>

        <div className="relative z-10 space-y-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/20 text-red-300 text-xs font-bold uppercase tracking-wider border border-red-500/30">
              <ShieldAlert className="w-4 h-4" />
              Restricted Access
            </div>
            <h1 className="text-5xl font-black leading-tight">
              Secure Admin<br />
              Control Panel
            </h1>
            <p className="text-white/70 text-lg font-medium max-w-md">
              Authorized personnel only. All access attempts are monitored and logged for security purposes.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 max-w-md">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <Shield className="w-8 h-8 mb-3 text-green-400" />
              <p className="text-3xl font-black">256-bit</p>
              <p className="text-white/60 text-sm font-medium">Encryption</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <Activity className="w-8 h-8 mb-3 text-blue-400" />
              <p className="text-3xl font-black">24/7</p>
              <p className="text-white/60 text-sm font-medium">Monitoring</p>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-white/40 text-sm">
          © 2026 Orixa Agency. Internal Management System.
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex items-center justify-center p-6 md:p-12 bg-background overflow-y-auto max-h-screen">
        <div className="w-full max-w-md space-y-5">
          {/* Mobile Logo */}
          <div className="lg:hidden flex justify-center mb-5">
            <Link href="/" className="flex items-center gap-3">
              <Image src={logoImg} alt="Orixa" width={40} height={40} />
              <span className="text-xl font-bold text-foreground">Orixa Digital Agency</span>
            </Link>
          </div>

          <div className="space-y-3 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 text-red-600 dark:text-red-400 text-xs font-bold uppercase tracking-wider border border-red-500/20">
              <ShieldAlert className="w-4 h-4" />
              Admin Access
            </div>
            <h2 className="text-4xl font-black tracking-tight text-foreground">Secure Login</h2>
            <p className="text-muted-foreground font-medium">
              Enter your credentials to continue
            </p>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-bold text-foreground">Admin Email</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input 
                          placeholder="admin@orixa.agency" 
                          {...field} 
                          className="pl-12 h-14 bg-background border-2 border-border focus:border-primary rounded-xl transition-all text-base"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-bold text-foreground">Secret Password</FormLabel>
                    <FormControl>
                          <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input 
                              type={showPassword ? 'text' : 'password'} 
                              placeholder="••••••••" 
                              {...field} 
                              className="pl-12 pr-12 h-14 bg-background border-2 border-border focus:border-primary rounded-xl transition-all text-base [&::-ms-reveal]:hidden [&::-webkit-password-decoration]:hidden"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                            >
                              {showPassword ? (
                                <Eye className="w-5 h-5" />
                              ) : (
                                <EyeOff className="w-5 h-5" />
                              )}
                            </button>
                          </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button 
                type="submit" 
                disabled={isLoading}
                className="w-full h-14 bg-primary hover:bg-primary/90 text-white font-bold text-base rounded-xl shadow-lg shadow-primary/20 transition-all"
              >
                {isLoading ? (
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <span className="flex items-center gap-2">
                    LOGIN
                  </span>
                )}
              </Button>
            </form>
          </Form>

          <div className="pt-4 border-t border-border">
            <p className="text-xs text-center text-muted-foreground">
              <Shield className="w-3 h-3 inline mr-1" />
              All login attempts are monitored and logged
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
