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
import { Lock, Mail, ArrowRight, Sparkles, User, Instagram, Youtube } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import logoImg from '@/assets/images/orixa-logo.png';
import { toast } from 'sonner';

const registerSchema = z.object({
  fullName: z.string().min(2, { message: 'Nama lengkap minimal 2 karakter' }),
  username: z.string().min(3, { message: 'Username minimal 3 karakter' }),
  email: z.string().email({ message: 'Email tidak valid' }),
  password: z.string().min(6, { message: 'Password minimal 6 karakter' }),
  confirmPassword: z.string().min(6, { message: 'Konfirmasi password minimal 6 karakter' }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Password tidak cocok",
  path: ["confirmPassword"],
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export function TalentRegisterForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: '',
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  async function onSubmit(values: RegisterFormValues) {
    setIsLoading(true);

    try {
      console.log('Talent Registration values:', values);
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast.success('Registration successful! Welcome to the creator network.');
      router.push('/auth/talent');
    } catch (error) {
      toast.error('An error occurred during registration.');
      setIsLoading(false);
    }
  }

  return (
    <div className="grid lg:grid-cols-2 min-h-screen max-h-screen overflow-hidden">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex flex-col justify-between p-12 bg-gradient-to-br from-primary via-primary/90 to-primary/80 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <div className="absolute top-20 right-20 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        
        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-3 group">
            <Image src={logoImg} alt="Orixa" width={48} height={48} className="group-hover:scale-110 transition-transform" />
            <span className="text-2xl font-bold">Orixa Agency</span>
          </Link>
        </div>

        <div className="relative z-10 space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl font-black leading-tight">
              Start Your Journey<br />
              As a Creator
            </h1>
            <p className="text-white/80 text-lg font-medium max-w-md">
              Create your profile, showcase your stats, and start receiving collaboration offers from premium brands.
            </p>
          </div>

          <div className="space-y-4 max-w-sm">
             <div className="flex items-center gap-4 bg-white/10 backdrop-blur-sm p-4 rounded-2xl border border-white/20">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-yellow-300" />
                </div>
                <div>
                    <h4 className="font-bold">Exclusive Opportunities</h4>
                    <p className="text-xs text-white/70">Access campaigns you won't find anywhere else.</p>
                </div>
             </div>
             <div className="flex items-center gap-4 bg-white/10 backdrop-blur-sm p-4 rounded-2xl border border-white/20">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                    <User className="w-5 h-5 text-blue-300" />
                </div>
                <div>
                    <h4 className="font-bold">Smart Analytics</h4>
                    <p className="text-xs text-white/70">Track your growth and performance in real-time.</p>
                </div>
             </div>
          </div>
        </div>

        <div className="relative z-10 text-white/60 text-sm">
          © 2026 Orixa Agency. Join 500+ successful creators.
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex items-center justify-center p-6 md:p-12 bg-background overflow-y-auto max-h-screen">
        <div className="w-full max-w-md space-y-8 py-8">
          {/* Mobile Logo */}
          <div className="lg:hidden flex justify-center mb-8">
            <Link href="/" className="flex items-center gap-3">
              <Image src={logoImg} alt="Orixa" width={40} height={40} />
              <span className="text-xl font-bold text-foreground">Orixa Agency</span>
            </Link>
          </div>

          <div className="space-y-3 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              Creator Registration
            </div>
            <h2 className="text-4xl font-black tracking-tight text-foreground">Get Noticed.</h2>
            <p className="text-muted-foreground font-medium">
              Join the most influential creator network today.
            </p>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel className="text-sm font-bold text-foreground">Full Name</FormLabel>
                        <FormControl>
                            <Input 
                                placeholder="John Doe" 
                                {...field} 
                                className="h-12 bg-background border-2 border-border focus:border-primary rounded-xl transition-all text-sm"
                            />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="username"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel className="text-sm font-bold text-foreground">Username</FormLabel>
                        <FormControl>
                            <Input 
                                placeholder="@username" 
                                {...field} 
                                className="h-12 bg-background border-2 border-border focus:border-primary rounded-xl transition-all text-sm"
                            />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
              </div>
              
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-bold text-foreground">Email Address</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input 
                          placeholder="creator@example.com" 
                          {...field} 
                          className="pl-12 h-12 bg-background border-2 border-border focus:border-primary rounded-xl transition-all text-sm"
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
                    <FormLabel className="text-sm font-bold text-foreground">Password</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input 
                          type="password" 
                          placeholder="••••••••" 
                          {...field} 
                          className="pl-12 h-12 bg-background border-2 border-border focus:border-primary rounded-xl transition-all text-sm"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-bold text-foreground">Confirm Password</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input 
                          type="password" 
                          placeholder="••••••••" 
                          {...field} 
                          className="pl-12 h-12 bg-background border-2 border-border focus:border-primary rounded-xl transition-all text-sm"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button 
                type="submit" 
                disabled={isLoading}
                className="w-full h-14 bg-primary hover:bg-primary/90 text-white font-bold text-base rounded-xl shadow-lg shadow-primary/20 transition-all mt-4"
              >
                {isLoading ? (
                  <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <span className="flex items-center gap-2">
                    Create Creator Account <ArrowRight className="w-5 h-5" />
                  </span>
                )}
              </Button>
            </form>
          </Form>

          <div className="text-center text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link href="/auth/talent" className="text-primary font-bold hover:underline">
              Sign In Instead
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
