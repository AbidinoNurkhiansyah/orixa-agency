'use client';

import { DashboardShell } from '@/components/layouts/dashboard-shell';
import { 
  LayoutDashboard, 
  Briefcase, 
  CreditCard, 
} from 'lucide-react';

const clientItems = [
  { title: 'Dashboard', href: '/client/dashboard', icon: LayoutDashboard },
  { title: 'My Jobs', href: '/client/job-saya', icon: Briefcase },
  { title: 'Invoice & Payment', href: '/client/invoice-payment', icon: CreditCard },
];

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardShell role="client" items={clientItems}>
      {children}
    </DashboardShell>
  );
}
