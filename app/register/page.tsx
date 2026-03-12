'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Briefcase, UserCircle2, Sparkles, ArrowRight } from 'lucide-react';
import logoImg from '@/assets/images/orixa-logo.png';

export default function RegisterSelectionPage() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden bg-[#0F1117]">
      {/* Background Decor */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-primary/20 blur-[150px] rounded-full" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-purple-600/10 blur-[150px] rounded-full" />

      <div className="relative z-10 w-full max-w-4xl px-6 py-12">
        <div className="text-center mb-16 space-y-4">
          <Link href="/" className="inline-flex items-center gap-3 mb-8 group">
            <div className="p-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl group-hover:border-primary/50 transition-all">
              <Image src={logoImg} alt="Orixa" width={40} height={40} />
            </div>
          </Link>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-4">
            <Sparkles className="w-4 h-4" />
            Join the Ecosystem
          </div>
          <h1 className="text-5xl md:text-6xl font-black tracking-tight text-white">
            Choose Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">Path.</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-xl mx-auto font-medium">
            Join the world's most innovative platform for creator marketing. Select the portal that fits your needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Client Path */}
          <Link href="/auth/client/register" className="group">
            <div className="h-full p-8 md:p-10 rounded-[40px] bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-primary/50 hover:bg-white/[0.05] transition-all duration-500 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
                <Briefcase className="w-32 h-32" />
              </div>
              
              <div className="w-16 h-16 rounded-3xl bg-primary/20 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Briefcase className="w-8 h-8 text-primary" />
              </div>
              
              <h3 className="text-3xl font-black text-white mb-4">I'm a Brand</h3>
              <p className="text-slate-400 font-medium mb-8 leading-relaxed">
                I want to discover top talent, manage campaigns, and scale my brand's digital presence.
              </p>
              
              <div className="flex items-center gap-3 text-primary font-bold uppercase tracking-widest text-sm">
                Get Started <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </div>
            </div>
          </Link>

          {/* Talent Path */}
          <Link href="/register/talent" className="group">
            <div className="h-full p-8 md:p-10 rounded-[40px] bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-purple-500/50 hover:bg-white/[0.05] transition-all duration-500 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
                <UserCircle2 className="w-32 h-32" />
              </div>
              
              <div className="w-16 h-16 rounded-3xl bg-purple-500/20 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <UserCircle2 className="w-8 h-8 text-purple-400" />
              </div>
              
              <h3 className="text-3xl font-black text-white mb-4">I'm a Talent</h3>
              <p className="text-slate-400 font-medium mb-8 leading-relaxed">
                I want to showcase my creativity, collaborate with global brands, and grow my career.
              </p>
              
              <div className="flex items-center gap-3 text-purple-400 font-bold uppercase tracking-widest text-sm">
                Join Now <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </div>
            </div>
          </Link>
        </div>

        <div className="mt-16 text-center">
          <p className="text-slate-500 text-sm font-medium">
            Already have an account?{' '}
            <Link href="/auth/login" className="text-white hover:text-primary transition-colors font-bold underline underline-offset-8">
              Sign In Instead
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
