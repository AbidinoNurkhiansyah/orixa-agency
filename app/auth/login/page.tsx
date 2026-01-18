import { LoginForm } from '@/features/auth/components/login-form';
import { Sparkles } from 'lucide-react';

export default function LoginPage() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden bg-slate-950">
      {/* Dynamic Background */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/20 blur-[120px] rounded-full animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[120px] rounded-full animate-pulse delay-700" />
      
      <div className="relative z-10 w-full max-w-md px-4">
        <div className="text-center mb-8 space-y-2">
          <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-white/5 border border-white/10 mb-4 animate-bounce">
            <Sparkles className="w-8 h-8 text-purple-400" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-white mb-2">
            Orixa <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Agency</span>
          </h1>
          <p className="text-slate-400">Digital Campaign Marketplace & Management</p>
        </div>

        <LoginForm />

        <div className="mt-8 pt-4 border-t border-white/5">
          <p className="text-[10px] text-center text-slate-600 uppercase tracking-widest leading-loose">
            Orixa Cloud Infrastructure &copy; 2026<br/>
            Secured by Auth.js Service
          </p>
        </div>
      </div>
    </div>
  );
}
