"use client";

import { DashboardShell } from '@/components/layouts/dashboard-shell';
import { 
  LayoutDashboard, 
  Briefcase, 
  CreditCard,
  UserCircle,
} from 'lucide-react';

import { useSession } from 'next-auth/react';

const clientItems = [
  { title: 'Dashboard', href: '/client/dashboard', icon: LayoutDashboard },
  { title: 'My Jobs', href: '/client/job-saya', icon: Briefcase },
  { title: 'Invoice & Payment', href: '/client/invoice-payment', icon: CreditCard },
  { title: 'Profile', href: '/client/profile', icon: UserCircle },
];

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession();
  const role = (session?.user as any)?.role?.toLowerCase() || 'client';

  return (
    <DashboardShell role={role as any} items={clientItems}>
      {children}
    </DashboardShell>
  );
}
