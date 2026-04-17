"use client";

import * as React from "react";
import { useQuery } from "@tanstack/react-query";
import { agencyService } from "@/services/agency-service";
import { AdminListTable } from "@/features/agency/components/admin-list-table";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";

export default function AdminManagementPage() {
  const { data: session, status } = useSession();

  // Guard: Only AGENCY owner can access this page
  React.useEffect(() => {
    if (status === "unauthenticated") {
      redirect("/auth/agency");
    }
    if (status === "authenticated" && (session?.user as any)?.role !== "AGENCY") {
      redirect("/agency/dashboard");
    }
  }, [status, session]);

  const { data: admins, isLoading, error } = useQuery({
    queryKey: ["agency-pics"],
    queryFn: agencyService.getPics,
  });

  if (status === "loading") {
    return null; // or a loading spinner
  }

  return (
    <div className="space-y-6">
      <AdminListTable 
        admins={admins} 
        isLoading={isLoading} 
        error={error} 
      />
    </div>
  );
}
