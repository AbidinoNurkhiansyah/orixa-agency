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
import { ShieldCheck } from "lucide-react";

const agencyItems = [
  { title: "Dashboard", href: "/agency/dashboard", icon: LayoutDashboard },
  { title: "My Jobs", href: "/agency/job-saya", icon: Briefcase },
  {
    title: "Management Talent",
    href: "/agency/management-talent",
    icon: Users,
  },
  {
    title: "Invoice & Payment",
    href: "/agency/invoice-payment",
    icon: CreditCard,
  },
  {
    title: "Management Admin",
    href: "/agency/management-admin",
    icon: ShieldCheck,
    role: "AGENCY",
  },
  { title: "Profile", href: "/agency/profile", icon: UserCircle },
];

export default function AgencyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session } = useSession();
  const role = (session?.user as any)?.role || "AGENCY";

  const filteredItems = agencyItems.filter((item) => {
    if ((item as any).role && (item as any).role !== role) return false;
    return true;
  });

  return (
    <DashboardShell role={role.toLowerCase() as any} items={filteredItems}>
      {children}
    </DashboardShell>
  );
}
