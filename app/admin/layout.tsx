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
  { title: 'Timeline (Pengaturan)', href: '/admin/dashboard', icon: LayoutDashboard },
  { title: 'Semua Job', href: '/admin/semua-job', icon: Layers },
  { title: 'Kontrak', href: '/admin/kontrak', icon: FileText },
  { title: 'Payment Masuk', href: '/admin/payment-masuk', icon: Download },
  { title: 'Payment Talent', href: '/admin/payment-talent', icon: Upload },
  { title: 'Monitoring WhatsApp', href: '/admin/monitoring-whatsapp', icon: MessageCircle },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardShell role="admin" items={adminItems}>
      {children}
    </DashboardShell>
  );
}
