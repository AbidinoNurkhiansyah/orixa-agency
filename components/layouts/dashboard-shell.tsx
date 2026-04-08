"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import { toast } from "sonner";
import { Sidebar } from "@/components/layouts/sidebar";
import { type SidebarItem } from "@/components/layouts/sidebar/sidebar.types";
import { DashboardHeader } from "@/components/layouts/navbar/dashboard-header";
import { LogoutDialog } from "@/components/layouts/sidebar/logout-dialog";
import { useUIStore } from "@/store";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface DashboardShellProps {
  children: ReactNode;
  role: "admin" | "client" | "talent" | "agency" | "pic";
  items: SidebarItem[];
}

export function DashboardShell({ children, role, items }: DashboardShellProps) {
  const { isSidebarOpen } = useUIStore();
  const router = useRouter();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const handleLogout = async () => {
    try {
      let callbackUrl = "/auth/client";
      if (role === "admin") callbackUrl = "/auth/admin";
      if (role === "agency" || role === "pic") callbackUrl = "/auth/agency";

      await signOut({
        callbackUrl,
        redirect: true,
      });
      toast.success("Berhasil keluar sistem. Sampai jumpa!");
    } catch (error) {
      toast.error("Gagal melakukan logout");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/50 dark:bg-[#09090b] flex">
      {/* Sidebar - Fixed on Desktop, Hidden on Mobile until toggled */}
      <Sidebar role={role} items={items} />

      {/* Main Content */}
      <main
        className={cn(
          "flex-1 min-h-screen transition-[margin] duration-300 ease-in-out flex flex-col p-4 gap-4 overflow-x-clip min-w-0 w-full",
          "ml-0",
          isSidebarOpen ? "md:ml-[17.3rem]" : "md:ml-[6.3rem]"
        )}
      >
        <DashboardHeader
          role={role}
          onLogout={() => setShowLogoutConfirm(true)}
        />

        <div className="mx-auto w-full max-w-[1600px] flex-1">{children}</div>
      </main>

      <LogoutDialog
        isOpen={showLogoutConfirm}
        onClose={() => setShowLogoutConfirm(false)}
        onConfirm={handleLogout}
      />
    </div>
  );
}
