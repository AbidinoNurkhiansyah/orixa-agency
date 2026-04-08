"use client";

import * as React from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  Loader2,
  Send,
  ChevronRight,
  ChevronLeft,
  UserCircle2,
  Info,
  Share2,
  AlertTriangle,
} from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { agencyService } from "@/services/agency-service";
import { cn } from "@/lib/utils";
import type { TalentUser } from "@/types";

// Steps
import { StepAccount } from "./talent-wizard/step-account";
import { StepPersonal } from "./talent-wizard/step-personal";
import { StepSocial } from "./talent-wizard/step-social";

import { StepIndicator } from "./talent-wizard/step-indicator";
import { motion, AnimatePresence } from "framer-motion";
import { talentSchema, type TalentFormValues } from "./talent-wizard/schema";
import { useAuthStore } from "@/store/use-auth-store";

interface TalentFormProps {
  initialData?: TalentUser;
  isEdit?: boolean;
}

const STEPS = [
  { id: 1, title: "Account", icon: UserCircle2, component: StepAccount },
  { id: 2, title: "Profile", icon: Info, component: StepPersonal },
  { id: 3, title: "Platforms", icon: Share2, component: StepSocial },
];

export const TalentForm = ({
  initialData,
  isEdit = false,
}: TalentFormProps) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { user: currentUser, setAuth } = useAuthStore();
  const [currentStep, setCurrentStep] = React.useState(1);
  const [loading, setLoading] = React.useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = React.useState(false);

  const form = useForm<TalentFormValues>({
    resolver: zodResolver(talentSchema) as any,
    mode: "onChange",
    defaultValues: {
      username: initialData?.username || "",
      email: initialData?.email || "",
      password: "",
      confirmPassword: "",
      full_name: initialData?.talentProfile?.full_name || "",
      niche: initialData?.talentProfile?.niche
        ? Array.isArray(initialData.talentProfile.niche)
          ? initialData.talentProfile.niche
          : typeof initialData.talentProfile.niche === "string"
            ? initialData.talentProfile.niche
                .split(",")
                .map((s: string) => s.trim())
            : [initialData.talentProfile.niche]
        : [],
      domicile: initialData?.talentProfile?.domicile || "",
      age: (initialData?.talentProfile?.age || "") as any,
      job: initialData?.talentProfile?.job || "",
      province: initialData?.talentProfile?.province || "",
      regency: initialData?.talentProfile?.regency || "",
      district: initialData?.talentProfile?.district || "",
      village: initialData?.talentProfile?.village || "",
      marital_status: initialData?.talentProfile?.marital_status || "single",
      gender: initialData?.talentProfile?.gender || "male",
      payout_bank: initialData?.talentProfile?.payout_bank || "",
      payout_account_number:
        initialData?.talentProfile?.payout_account_number || "",
      payout_name: initialData?.talentProfile?.payout_name || "",
      payout_qr_path: initialData?.talentProfile?.payout_qr_path || "",
      profile_photo_path: initialData?.talentProfile?.profile_photo_path || "",
      status: initialData?.status === "ACTIVE" ? "ACTIVE" : "SUSPENDED",
      social_media:
        (initialData?.talentProfile?.social_media as any) ||
        ([
          {
            platform: "instagram",
            username: "",
            followers_count: 0,
            avg_likes: 0,
            avg_comments: 0,
            link: "",
            avg_views: 0,
            engagement_rate: 0,
            performance_screenshot_path: "",
          },
        ] as any),
    },
  });

  const nextStep = async () => {
    let fieldsToValidate: any[] = [];
    switch (currentStep) {
      case 1:
        fieldsToValidate = ["username", "email", "password", "confirmPassword"];
        if (isEdit) fieldsToValidate.push("status");
        break;
      case 2:
        fieldsToValidate = [
          "full_name",
          "niche",
          "age",
          "job",
          "marital_status",
          "gender",
          "domicile",
        ];
        break;
      case 3:
        fieldsToValidate = ["social_media"];
        break;
    }

    const isValid = await form.trigger(fieldsToValidate as any);

    if (isValid) {
      // Direct check for password mismatch to avoid root refinement issues with trigger([])
      if (currentStep === 1) {
        const password = form.getValues("password");
        const confirmPassword = form.getValues("confirmPassword");

        if (password !== confirmPassword) {
          form.setError("confirmPassword", {
            type: "manual",
            message: "Passwords do not match",
          });
          return;
        }

        if (!isEdit && !password) {
          form.setError("password", {
            type: "manual",
            message: "Password is required for new talent",
          });
          return;
        }
      }
      setCurrentStep((prev) => prev + 1);
    } else {
      toast.error("Please clear the form errors.");
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const onSubmit = async (values: TalentFormValues) => {
    try {
      setLoading(true);
      // Remove confirmPassword from payload
      const { confirmPassword, ...data } = values;

      const payload = {
        ...data,
        niche: Array.isArray(values.niche)
          ? values.niche.join(", ")
          : values.niche,
        followers: values.social_media.reduce(
          (acc, curr) => acc + Number(curr.followers_count || 0),
          0,
        ),
        platform: values.social_media[0]?.platform || "none",
      };

      if (isEdit && initialData) {
        if (!payload.password) delete payload.password;
        await agencyService.updateTalent(initialData.user_id, payload);
        
        // Update local auth store if editing self
        if (currentUser?.user_id === initialData.user_id) {
          // Merge current user data with updated fields
          const updatedUser = {
            ...currentUser,
            ...payload,
            // Ensure avatar updates if changed
            talentProfile: {
              ...((currentUser as any).talentProfile || {}),
              profile_photo_path: payload.profile_photo_path || (currentUser as any).talentProfile?.profile_photo_path
            }
          };
          setAuth(updatedUser as any, useAuthStore.getState().token);
        }

        toast.success("Talent updated successfully");
        
        // Invalidate specific talent query to force detail page refresh
        queryClient.invalidateQueries({ queryKey: ["agency-talent", initialData.user_id] });
      } else {
        if (!payload.password) {
          form.setError("password", {
            message: "Password is required for new talent",
          });
          setCurrentStep(1);
          setLoading(false);
          return;
        }
        await agencyService.createTalent(payload);
        toast.success("Talent added successfully");
      }

      queryClient.invalidateQueries({ queryKey: ["agency-talents"] });
      router.push("/agency/management-talent");
      router.refresh();
    } catch (error: any) {
      toast.error(error.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const CurrentStepComponent = STEPS[currentStep - 1].component;

  return (
    <div className="w-full">
      <div className="bg-white dark:bg-[#12121a] shadow-md backdrop-blur-sm rounded-2xl border border-white/20 dark:border-white/5 overflow-hidden flex flex-col">
        {/* Progress Header */}
        <div className="p-6 md:p-8 pb-6 border-b border-slate-100 dark:border-white/5 bg-slate-50/50 dark:bg-white/[0.02]">
          <div className="space-y-8">
            <StepIndicator step={currentStep} steps={STEPS} />
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-1">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                  Step {currentStep} information
                </p>
                <h1 className="text-3xl font-black tracking-tighter text-slate-900 dark:text-white leading-tight">
                  {isEdit ? "Update Talent" : "Register Talent"}
                </h1>
              </div>
            </div>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6 md:p-8 relative">
          <FormProvider {...form}>
            <form
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                if (currentStep < 3) {
                  nextStep();
                } else {
                  setShowConfirmDialog(true);
                }
              }}
              className="flex flex-col"
            >
              <div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <CurrentStepComponent isEdit={isEdit} />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Navigation Footer */}
              <div className="mt-8 pt-6 border-t border-slate-100 dark:border-white/5 flex items-center justify-between gap-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleBack}
                  disabled={currentStep === 1 || loading}
                  className={cn(
                    "h-14 px-10 rounded-2xl text-xs font-bold border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors duration-200 active:scale-95 uppercase tracking-widest cursor-pointer",
                    currentStep === 1 && "invisible",
                  )}
                >
                  <ChevronLeft className="w-4 h-4 mr-2" /> Previous
                </Button>

                {currentStep < 3 ? (
                  <Button
                    type="button"
                    onClick={nextStep}
                    className="h-12 px-12 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black text-xs rounded-2xl shadow-xl shadow-slate-200 dark:shadow-none transition-colors duration-200 active:scale-95 group uppercase tracking-widest cursor-pointer"
                  >
                    Next
                    <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                ) : (
                  <AlertDialog
                    open={showConfirmDialog}
                    onOpenChange={setShowConfirmDialog}
                  >
                    <Button
                      type="button"
                      onClick={async () => {
                        const isValid = await form.trigger(["social_media"]);
                        if (isValid) {
                          setShowConfirmDialog(true);
                        } else {
                          toast.error("Please clear the form errors.");
                        }
                      }}
                      disabled={loading}
                      className="h-14 px-12 bg-primary text-white font-black text-xs rounded-2xl shadow-xl shadow-primary/20 transition-all active:scale-95 flex items-center justify-center gap-2 uppercase tracking-widest cursor-pointer"
                    >
                      {loading ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <div className="flex items-center gap-2">
                          {isEdit ? "Save Changes" : "Complete Registration"}{" "}
                          <Send className="w-4 h-4" />
                        </div>
                      )}
                    </Button>
                    <AlertDialogContent className="rounded-3xl border-slate-100 dark:border-white/5 bg-white dark:bg-slate-900 shadow-2xl">
                      <AlertDialogHeader>
                        <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                          <AlertTriangle className="w-6 h-6 text-primary" />
                        </div>
                        <AlertDialogTitle className="text-xl font-black tracking-tight text-slate-900 dark:text-white">
                          {isEdit ? "Save Changes?" : "Finalize Registration?"}
                        </AlertDialogTitle>
                        <AlertDialogDescription className="text-sm text-slate-500 dark:text-slate-400">
                          {isEdit
                            ? "Are you sure you want to update this talent's information? This action will apply changes immediately."
                            : "Please review all information before finalizing. Once registered, this talent will be added to your agency database."}
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter className="mt-6 gap-3">
                        <AlertDialogCancel className="h-12 px-6 rounded-2xl border-slate-200 dark:border-white/10 font-bold text-xs uppercase tracking-widest hover:bg-slate-50 dark:hover:bg-white/5 transition-all cursor-pointer">
                          Go Back
                        </AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => form.handleSubmit(onSubmit as any)()}
                          className="h-12 px-8 rounded-2xl bg-primary text-white font-black text-xs uppercase tracking-widest shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all cursor-pointer"
                        >
                          {isEdit
                            ? "Yes, Save changes"
                            : "Yes, Register Talent"}
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                )}
              </div>
            </form>
          </FormProvider>
        </div>
      </div>
    </div>
  );
};
