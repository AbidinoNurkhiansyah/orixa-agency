"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Lock, Mail, Briefcase, Users, Zap, Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import logoImg from "@/assets/images/orixa-logo.png";
import { signIn } from "next-auth/react";
import { toast } from "sonner";

const loginSchema = z.object({
  email: z.string().email({ message: "Email tidak valid" }),
  password: z.string().min(6, { message: "Password minimal 6 karakter" }),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function ClientLoginForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: LoginFormValues) {
    setIsLoading(true);

    try {
      const result = await signIn("credentials", {
        email: values.email,
        password: values.password,
        redirect: false,
      });

      if (result?.error) {
        if (result.error.includes("ACCOUNT_NOT_FOUND")) {
          toast.error("Account not found. Please register your account first.");
        } else {
          toast.error("Login Failed. Please check your email and password.");
        }
        setIsLoading(false);
      } else {
        toast.success("Welcome back to Orixa!");
        setIsLoading(false);
        router.push("/client/dashboard");
      }
    } catch (error) {
      toast.error("An error occurred during login.");
      setIsLoading(false);
    }
  }

  if (!mounted) return null;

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
              <Image
                src={logoImg}
                alt="Orixa"
                width={32}
                height={32}
                className="group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <span className="text-2xl font-black tracking-tighter">
              Orixa Digital Agency
            </span>
          </Link>
        </div>

        <div className="relative z-10 space-y-10">
          <div className="space-y-6">
            <h1 className="text-6xl font-black leading-[0.9] tracking-tight">
              Elevate Your
              <br />
              <span className="text-primary">Digital Identity.</span>
            </h1>
            <p className="text-white/60 text-lg font-medium max-w-md leading-relaxed">
              The premier ecosystem for brands to discover, collaborate, and
              scale with the world's most influential creators.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 max-w-sm">
            <div className="bg-white/[0.03] backdrop-blur-xl rounded-3xl p-6 border border-white/10 hover:border-white/20 transition-all duration-500 group/card">
              <div className="w-10 h-10 rounded-2xl bg-primary/20 flex items-center justify-center mb-4 group-hover/card:scale-110 transition-transform">
                <Users className="w-5 h-5 text-primary" />
              </div>
              <p className="text-3xl font-black tracking-tighter">1.2M+</p>
              <p className="text-white/40 text-xs font-bold uppercase tracking-widest mt-1">
                Creator Reach
              </p>
            </div>
            <div className="bg-white/[0.03] backdrop-blur-xl rounded-3xl p-6 border border-white/10 hover:border-white/20 transition-all duration-500 group/card">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 flex items-center justify-center mb-4 group-hover/card:scale-110 transition-transform">
                <Zap className="w-5 h-5 text-emerald-400" />
              </div>
              <p className="text-3xl font-black tracking-tighter">98.4%</p>
              <p className="text-white/40 text-xs font-bold uppercase tracking-widest mt-1">
                ROI Efficiency
              </p>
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
        <div className="w-full max-w-md space-y-10 py-12">
          {/* Mobile Logo */}
          <div className="lg:hidden flex flex-col items-center mb-10 space-y-4">
            <div className="p-3 bg-primary/10 rounded-2xl">
              <Image src={logoImg} alt="Orixa" width={40} height={40} />
            </div>
            <span className="text-2xl font-black tracking-tighter">
              Orixa Digital Agency<span className="text-primary">.</span>
            </span>
          </div>

          <div className="space-y-4 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
              <Briefcase className="w-3.5 h-3.5" />
              Client Portal
            </div>
            <div className="space-y-2">
              <h2 className="text-4xl font-black tracking-tighter text-slate-900 dark:text-white">
                Success Starts Here.
              </h2>
              <p className="text-slate-500 dark:text-slate-400 font-medium text-sm">
                Enter your credentials to access your campaign management suite.
              </p>
            </div>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="space-y-1.5" id="business-email">
                    <FormLabel className="text-xs font-bold text-slate-700 dark:text-slate-300 tracking-wider ml-1">
                      Business Email
                    </FormLabel>
                    <div className="relative group">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 transition-colors group-focus-within:text-primary">
                        <Mail className="h-5 w-5 text-slate-400" />
                      </div>
                      <FormControl>
                        <Input
                          placeholder="Enter Your Business Email"
                          {...field}
                          className="pl-12 h-14 bg-white dark:bg-white/[0.02] border-slate-200 dark:border-white/10 focus:border-primary/50 focus:ring-4 focus:ring-primary/5 rounded-2xl transition-all text-base font-medium shadow-sm"
                        />
                      </FormControl>
                    </div>
                    <FormMessage className="text-[10px] font-bold ml-1" />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem className="space-y-1.5" id="password">
                    <div className="flex items-center justify-between px-1">
                      <FormLabel className="text-xs font-bold text-slate-700 dark:text-slate-300 tracking-wider">
                        Password
                      </FormLabel>
                      <Link
                        href="/forgot-password"
                        className="text-[12px] font-bold text-primary tracking-widest hover:underline underline-offset-4"
                      >
                        Forgot Password?
                      </Link>
                    </div>
                    <div className="relative group">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 transition-colors group-focus-within:text-primary">
                        <Lock className="h-5 w-5 text-slate-400" />
                      </div>
                      <FormControl>
                        <Input
                          type={showPassword ? "text" : "password"}
                          placeholder="••••••••"
                          {...field}
                          className="pl-12 pr-12 h-14 bg-white dark:bg-white/[0.02] border-slate-200 dark:border-white/10 focus:border-primary/50 focus:ring-4 focus:ring-primary/5 rounded-2xl transition-all text-base font-medium shadow-sm"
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
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-14 bg-primary hover:brightness-110 text-white font-black text-sm uppercase tracking-widest rounded-2xl shadow-xl shadow-primary/20 transition-all active:scale-[0.98] mt-2 group cursor-pointer"
              >
                {isLoading ? (
                  <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <span className="flex items-center gap-3">LOGIN</span>
                )}
              </Button>
            </form>
          </Form>

          <div className="pt-6 text-center">
            <p className="text-sm text-slate-500 font-medium">
              Don't have an account?{" "}
              <Link
                href="/auth/client/register"
                className="text-primary font-black hover:underline underline-offset-4"
              >
                Register Now
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
