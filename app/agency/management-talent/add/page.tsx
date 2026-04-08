"use client";

import { Button } from "@/components/ui/button";
import { TalentForm } from "@/features/agency/components/talent-form";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export default function AddTalentPage() {
  const router = useRouter();
  return (
    <div className="pt-1">
      <div className="mb-4">
        <Button
          variant="ghost"
          onClick={() => router.push("/agency/management-talent")}
          className="group flex items-center gap-2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 transition-colors w-fit pl-0 hover:bg-transparent cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
          <span className="font-medium">Back to Management</span>
        </Button>
      </div>
      <TalentForm />
    </div>
  );
}
