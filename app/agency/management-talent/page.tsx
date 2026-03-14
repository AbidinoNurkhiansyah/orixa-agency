"use client";

import * as React from "react";
import { useQuery } from "@tanstack/react-query";
import { agencyService } from "@/services/agency-service";
import { TalentListTable } from "@/features/agency/components/talent-list-table";

export default function ManagementTalentPage() {
  const {
    data: talents,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["agency-talents"],
    queryFn: () => agencyService.getTalents(),
  });

  return (
    <div className="pt-1">
      <TalentListTable talents={talents} isLoading={isLoading} error={error} />
    </div>
  );
}
