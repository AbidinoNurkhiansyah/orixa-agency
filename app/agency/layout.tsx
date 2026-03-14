"use client";

import { DashboardShell } from "@/components/layouts/dashboard-shell";
import {
  LayoutDashboard,
  Briefcase,
  CreditCard,
  UserCircle,
  Users,
} from "lucide-react";

import { useSession } from "next-auth/react";

const agencyItems = [
  { title: "Dashboard", href: "/agency/dashboard", icon: LayoutDashboard },
  {
    title: "Management Talent",
    href: "/agency/management-talent",
    icon: Users,
  },
  { title: "My Jobs", href: "/agency/job-saya", icon: Briefcase },
  {
    title: "Invoice & Payment",
    href: "/agency/invoice-payment",
    icon: CreditCard,
  },
  { title: "Profile", href: "/agency/profile", icon: UserCircle },
];

export default function AgencyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session } = useSession();
  const role = (session?.user as any)?.role?.toLowerCase() || "agency";

  return (
    <DashboardShell role={role as any} items={agencyItems}>
      {children}
    </DashboardShell>
  );
}
