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
import { Lock, Mail, Briefcase, Users, Zap, Building2, User, Eye, EyeOff, Phone, MapPin } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import logoImg from '@/assets/images/orixa-logo.png';
import { toast } from 'sonner';
import { authService } from '@/services/auth-service';

const registerSchema = z.object({
  companyName: z.string().min(2, { message: 'Nama perusahaan minimal 2 karakter' }),
  fullName: z.string().min(2, { message: 'Nama lengkap minimal 2 karakter' }),
  email: z.string().email({ message: 'Email tidak valid, harus menyertakan "@"' }),
  password: z.string()
    .min(6, { message: 'Password minimal 6 karakter' })
    .regex(/[A-Z]/, { message: 'Password harus mengandung huruf kapital' })
    .regex(/[0-9]/, { message: 'Password harus mengandung angka' })
    .regex(/[^A-Za-z0-9]/, { message: 'Password harus mengandung karakter spesial' }),
  confirmPassword: z.string().min(6, { message: 'Konfirmasi password minimal 6 karakter' }),
  phone: z.string()
    .min(11, { message: 'Nomor telepon minimal 11 digit' })
    .max(13, { message: 'Nomor telepon maksimal 13 digit' })
    .regex(/^[0-9]+$/, { message: 'Nomor telepon hanya boleh berisi angka' }),
  address: z.string().min(5, { message: 'Alamat minimal 5 karakter' }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Password tidak cocok",
  path: ["confirmPassword"],
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export function ClientRegisterForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      companyName: '',
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
      phone: '',
      address: '',
    },
  });

  async function onSubmit(values: RegisterFormValues) {
    setIsLoading(true);

    try {
      await authService.registerClient({
        username: values.fullName,
        email: values.email,
        password: values.password,
        company_name: values.companyName,
        phone: values.phone,
        address: values.address,
      });
      
      toast.success('Registration successful! Please login.');
      router.push('/auth/client');
    } catch (error: any) {
      toast.error(error.message || 'An error occurred during registration.');
      setIsLoading(false);
    }
  }

  return (
    <div className="grid lg:grid-cols-2 min-h-screen max-h-screen overflow-hidden">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex flex-col justify-between p-12 bg-[#1E1B4B] text-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150" />
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[60%] h-[60%] bg-primary/10 rounded-full blur-[120px]" />
        
        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="p-2 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 group-hover:border-primary/50 transition-colors">
              <Image src={logoImg} alt="Orixa" width={32} height={32} className="group-hover:scale-110 transition-transform duration-500" />
            </div>
            <span className="text-2xl font-black tracking-tighter">Orixa Digital Agency<span className="text-primary italic">.</span></span>
          </Link>
        </div>

        <div className="relative z-10 space-y-10">
          <div className="space-y-6">
            <h1 className="text-6xl font-black leading-[0.9] tracking-tight">
              Scale Your<br />
              <span className="text-primary">Business Faster.</span>
            </h1>
            <p className="text-white/60 text-lg font-medium max-w-md leading-relaxed">
              Join the elite circle of brands leveraging our AI-powered creator marketplace to dominate their industries.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 max-w-sm">
            <div className="bg-white/[0.03] backdrop-blur-xl rounded-3xl p-6 border border-white/10 hover:border-white/20 transition-all duration-500 group/card">
              <div className="w-10 h-10 rounded-2xl bg-primary/20 flex items-center justify-center mb-4 group-hover/card:scale-110 transition-transform">
                <Users className="w-5 h-5 text-primary" />
              </div>
              <p className="text-3xl font-black tracking-tighter">5k+</p>
              <p className="text-white/40 text-xs font-bold uppercase tracking-widest mt-1">Active Brands</p>
            </div>
            <div className="bg-white/[0.03] backdrop-blur-xl rounded-3xl p-6 border border-white/10 hover:border-white/20 transition-all duration-500 group/card">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 flex items-center justify-center mb-4 group-hover/card:scale-110 transition-transform">
                <Zap className="w-5 h-5 text-emerald-400" />
              </div>
              <p className="text-3xl font-black tracking-tighter">10k+</p>
              <p className="text-white/40 text-xs font-bold uppercase tracking-widest mt-1">Campaigns Run</p>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center gap-6 text-white/40 text-xs font-bold tracking-widest uppercase">
          <span>Orixa Digital Agency</span>
          <div className="w-1 h-1 rounded-full bg-white/20" />
          <span>v2.4.0</span>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex items-center justify-center p-6 md:p-12 bg-[#FDFDFF] dark:bg-[#0B0E14] max-h-screen relative">

        <div className="w-full max-w-md space-y-6 py-8">
          {/* Mobile Logo */}
          <div className="lg:hidden flex flex-col items-center mb-6 space-y-3">
            <div className="p-3 bg-primary/10 rounded-2xl">
              <Image src={logoImg} alt="Orixa" width={40} height={40} />
            </div>
            <span className="text-xl font-black tracking-tighter">Orixa Digital Agency<span className="text-primary">.</span></span>
          </div>

          <div className="space-y-2 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
              <Briefcase className="w-3.5 h-3.5" />
              Client Partner Registration
            </div>
            <div className="space-y-1">
              <h2 className="text-3xl font-black tracking-tighter text-slate-900 dark:text-white">Join the Network.</h2>
              <p className="text-slate-500 dark:text-slate-400 font-medium text-xs">
                Create your business account to start collaborating with top creators.
              </p>
            </div>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
              <FormField
                control={form.control}
                name="companyName"
                render={({ field }) => (
                  <FormItem className="space-y-1.5">
                    <FormLabel className="text-xs font-bold text-slate-700 dark:text-slate-300 tracking-wider ml-1">Company Name</FormLabel>
                    <div className="relative group">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 transition-colors group-focus-within:text-primary">
                        <Building2 className="h-5 w-5 text-slate-400" />
                      </div>
                      <FormControl>
                        <Input 
                          placeholder="Your Company Name" required autoComplete="off"
                          {...field} 
                          className="pl-12 h-11 bg-white dark:bg-white/[0.02] border-slate-200 dark:border-white/10 focus:border-primary/50 focus:ring-4 focus:ring-primary/5 rounded-2xl transition-all text-sm font-medium shadow-sm"
                        />
                      </FormControl>
                    </div>
                    <FormMessage className="text-[10px] font-bold ml-1" />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem className="space-y-1.5">
                    <FormLabel className="text-xs font-bold text-slate-700 dark:text-slate-300 tracking-wider ml-1">Full Name</FormLabel>
                    <div className="relative group">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 transition-colors group-focus-within:text-primary">
                        <User className="h-5 w-5 text-slate-400" />
                      </div>
                      <FormControl>
                        <Input 
                          placeholder="Your Professional Name" required autoComplete="off"
                          {...field} 
                          className="pl-12 h-11 bg-white dark:bg-white/[0.02] border-slate-200 dark:border-white/10 focus:border-primary/50 focus:ring-4 focus:ring-primary/5 rounded-2xl transition-all text-sm font-medium shadow-sm"
                        />
                      </FormControl>
                    </div>
                    <FormMessage className="text-[10px] font-bold ml-1" />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem className="space-y-1.5">
                      <FormLabel className="text-xs font-bold text-slate-700 dark:text-slate-300 tracking-wider ml-1">Phone Number</FormLabel>
                      <div className="relative group">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 transition-colors group-focus-within:text-primary">
                          <Phone className="h-5 w-5 text-slate-400" />
                        </div>
                        <FormControl>
                          <Input 
                            placeholder="08123456789" required autoComplete="off"
                            type="tel"
                            {...field} 
                            maxLength={13}
                            onChange={(e) => {
                              const value = e.target.value.replace(/[^0-9]/g, '');
                              field.onChange(value);
                            }}
                            className="pl-12 h-11 bg-white dark:bg-white/[0.02] border-slate-200 dark:border-white/10 focus:border-primary/50 focus:ring-4 focus:ring-primary/5 rounded-2xl transition-all text-sm font-medium shadow-sm"
                          />
                        </FormControl>
                      </div>
                      <FormMessage className="text-[10px] font-bold ml-1" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem className="space-y-1.5">
                      <FormLabel className="text-xs font-bold text-slate-700 dark:text-slate-300 tracking-wider ml-1">Business Address</FormLabel>
                      <div className="relative group">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 transition-colors group-focus-within:text-primary">
                          <MapPin className="h-5 w-5 text-slate-400" />
                        </div>
                        <FormControl>
                          <Input 
                            placeholder="Jakarta, Indonesia" required autoComplete="off"
                            {...field} 
                            className="pl-12 h-11 bg-white dark:bg-white/[0.02] border-slate-200 dark:border-white/10 focus:border-primary/50 focus:ring-4 focus:ring-primary/5 rounded-2xl transition-all text-sm font-medium shadow-sm"
                          />
                        </FormControl>
                      </div>
                      <FormMessage className="text-[10px] font-bold ml-1" />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="space-y-1.5">
                    <FormLabel className="text-xs font-bold text-slate-700 dark:text-slate-300 tracking-wider ml-1">Business Email</FormLabel>
                    <div className="relative group">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 transition-colors group-focus-within:text-primary">
                        <Mail className="h-5 w-5 text-slate-400" />
                      </div>
                      <FormControl>
                        <Input 
                          placeholder="Enter Your Business Email" required type="email" autoComplete="off"
                          {...field} 
                          className="pl-12 h-11 bg-white dark:bg-white/[0.02] border-slate-200 dark:border-white/10 focus:border-primary/50 focus:ring-4 focus:ring-primary/5 rounded-2xl transition-all text-sm font-medium shadow-sm"
                        />
                      </FormControl>
                    </div>
                    <FormMessage className="text-[10px] font-bold ml-1" />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem className="space-y-1.5">
                      <FormLabel className="text-xs font-bold text-slate-700 dark:text-slate-300 tracking-wider ml-1">Password</FormLabel>
                      <div className="relative group">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 transition-colors group-focus-within:text-primary">
                          <Lock className="h-5 w-5 text-slate-400" />
                        </div>
                        <FormControl>
                          <Input 
                            type={showPassword ? "text" : "password"} required autoComplete="off"
                            placeholder="••••••••" 
                            {...field} 
                            className="pl-12 pr-12 h-11 bg-white dark:bg-white/[0.02] border-slate-200 dark:border-white/10 focus:border-primary/50 focus:ring-4 focus:ring-primary/5 rounded-2xl transition-all text-sm font-medium shadow-sm"
                          />
                        </FormControl>
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                        >
                          {showPassword ? (
                            <EyeOff className="h-5 w-5" />
                          ) : (
                            <Eye className="h-5 w-5" />
                          )}
                        </button>
                      </div>
                      <FormMessage className="text-[10px] font-bold ml-1" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem className="space-y-1.5">
                      <FormLabel className="text-xs font-bold text-slate-700 dark:text-slate-300 tracking-wider ml-1">Confirm</FormLabel>
                      <div className="relative group">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 transition-colors group-focus-within:text-primary">
                          <Lock className="h-5 w-5 text-slate-400" />
                        </div>
                        <FormControl>
                          <Input 
                            type={showConfirmPassword ? "text" : "password"} required autoComplete="off"
                            placeholder="••••••••" 
                            {...field} 
                            className="pl-12 pr-12 h-11 bg-white dark:bg-white/[0.02] border-slate-200 dark:border-white/10 focus:border-primary/50 focus:ring-4 focus:ring-primary/5 rounded-2xl transition-all text-sm font-medium shadow-sm"
                          />
                        </FormControl>
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                        >
                          {showConfirmPassword ? (
                            <EyeOff className="h-5 w-5" />
                          ) : (
                            <Eye className="h-5 w-5" />
                          )}
                        </button>
                      </div>
                      <FormMessage className="text-[10px] font-bold ml-1" />
                    </FormItem>
                  )}
                />
              </div>
              
              <div className="space-y-3">
                <Button 
                  type="submit" 
                  disabled={isLoading}
                  className="w-full h-14 bg-primary hover:brightness-110 text-white font-black text-sm uppercase tracking-widest rounded-2xl shadow-xl shadow-primary/20 transition-all active:scale-[0.98] group"
                >
                  {isLoading ? (
                    <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <span className="flex items-center gap-3">
                      CREATE ACCOUNT
                    </span>
                  )}
                </Button>

                <div className="text-center">
                  <p className="text-sm text-slate-500 font-medium">
                    Already have an account?{' '}
                    <Link href="/auth/client" className="text-primary font-black hover:underline underline-offset-4">
                      Login Now
                    </Link>
                  </p>
                </div>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}
