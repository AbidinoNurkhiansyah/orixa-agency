'use client';

import { DashboardShell } from '@/components/layouts/dashboard-shell';
import { 
  LayoutDashboard, 
  Layers, 
  FileText, 
  Download, 
  Upload, 
  MessageCircle 
} from 'lucide-react';

const adminItems = [
  { title: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { title: 'All Jobs', href: '/admin/semua-job', icon: Layers },
  { title: 'Contracts', href: '/admin/kontrak', icon: FileText },
  { title: 'Payment In', href: '/admin/payment-masuk', icon: Download },
  { title: 'Payment Out', href: '/admin/payment-talent', icon: Upload },
  { title: 'WhatsApp Monitoring', href: '/admin/monitoring-whatsapp', icon: MessageCircle },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardShell role="admin" items={adminItems}>
      {children}
    </DashboardShell>
  );
}
