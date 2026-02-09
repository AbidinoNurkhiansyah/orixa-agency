import { LucideIcon } from 'lucide-react';

interface SidebarStatProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
}

export function SidebarStat({ label, value, icon: Icon }: SidebarStatProps) {
  return (
    <div className="flex items-center gap-4 group">
      <div className="w-10 h-10 rounded-2xl bg-slate-100 dark:bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
        <Icon className="w-4 h-4 text-slate-400 group-hover:text-primary transition-colors" />
      </div>
      <div>
        <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 leading-none mb-1">{label}</p>
        <p className="text-sm font-black text-slate-700 dark:text-slate-200">{value}</p>
      </div>
    </div>
  );
}
