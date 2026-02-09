import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';
import { ReactNode } from 'react';

interface SectionWrapperProps {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
  iconBg: string;
}

export function SectionWrapper({ icon: Icon, title, children, iconBg }: SectionWrapperProps) {
  return (
    <div className="space-y-6 animate-in slide-in-from-left-4 duration-700">
      <div className="flex items-center gap-4">
        <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-lg", iconBg)}>
          <Icon className="w-6 h-6" />
        </div>
        <h3 className="text-2xl font-black tracking-tighter text-slate-900 dark:text-white">{title}</h3>
      </div>
      <div>
        {children}
      </div>
    </div>
  );
}
