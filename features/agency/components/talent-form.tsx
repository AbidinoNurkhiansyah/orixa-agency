"use client";

import * as React from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Loader2,
  ArrowLeft,
  Send,
  ChevronRight,
  ChevronLeft,
  UserCircle2,
  Info,
  Share2,
} from "lucide-react";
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

const socialMediaSchema = z.object({
  platform: z.enum(["instagram", "tiktok", "youtube"]),
  username: z.string().min(1, "Username is required"),
  followers_count: z.coerce.number().min(0),
  link: z.string().url("Invalid URL").optional().or(z.literal("")),
  avg_views: z.coerce.number().min(0),
  engagement_rate: z.coerce.number().min(0),
});

const talentSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  email: z.string().email("Invalid email"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .optional()
    .or(z.literal("")),
  full_name: z.string().min(1, "Full Name is required"),
  niche: z.string().min(1, "Niche is required"),
  domicile: z.string().min(1, "Domicile is required"),
  age: z.coerce.number().min(1, "Age is required"),
  job: z.string().min(1, "Job is required"),
  marital_status: z.enum(["single", "married"]),
  gender: z.enum(["male", "female_non_hijab", "female_hijab"]),
  payout_bank: z.string().optional(),
  status: z.enum(["ACTIVE", "SUSPENDED"]).optional(),
  social_media: z
    .array(socialMediaSchema)
    .min(1, "At least one social media is required"),
});

type TalentFormValues = z.infer<typeof talentSchema>;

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
  const [currentStep, setCurrentStep] = React.useState(1);
  const [loading, setLoading] = React.useState(false);

  const form = useForm<TalentFormValues>({
    resolver: zodResolver(talentSchema) as any,
    mode: "onChange",
    defaultValues: {
      username: initialData?.username || "",
      email: initialData?.email || "",
      password: "",
      full_name: initialData?.talentProfile?.full_name || "",
      niche: initialData?.talentProfile?.niche || "",
      domicile: initialData?.talentProfile?.domicile || "",
      age: initialData?.talentProfile?.age || undefined,
      job: initialData?.talentProfile?.job || "",
      marital_status: initialData?.talentProfile?.marital_status || "single",
      gender: initialData?.talentProfile?.gender || "male",
      payout_bank: initialData?.talentProfile?.payout_bank || "",
      status: initialData?.status === "ACTIVE" ? "ACTIVE" : "SUSPENDED",
      social_media: (initialData?.talentProfile?.social_media as any) || [
        {
          platform: "instagram",
          username: "",
          followers_count: 0,
          link: "",
          avg_views: 0,
          engagement_rate: 0,
        },
      ],
    },
  });

  const nextStep = async () => {
    let fieldsToValidate: any[] = [];
    switch (currentStep) {
      case 1:
        fieldsToValidate = ["username", "email", "password"];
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

    const isValid = await form.trigger(fieldsToValidate);
    if (isValid) {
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
      const payload = {
        ...values,
        followers: values.social_media.reduce(
          (acc, curr) => acc + (curr.followers_count || 0),
          0,
        ),
        platform: values.social_media[0]?.platform || "none",
      };

      if (isEdit && initialData) {
        if (!payload.password) delete payload.password;
        await agencyService.updateTalent(initialData.user_id, payload);
        toast.success("Talent updated successfully");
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
      <div className="bg-white dark:bg-[#12121a] shadow-md backdrop-blur-sm rounded-2xl border border-white/20 dark:border-white/5 overflow-hidden flex flex-col transition-all duration-500">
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
              <div className="px-4 py-2 bg-white dark:bg-white/5 rounded-2xl border border-slate-200 dark:border-white/10 shadow-sm">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  {STEPS[currentStep - 1].title} Setup
                </span>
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
                  form.handleSubmit(onSubmit)();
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
              <div className="mt-8 pt-6 border-t border-slate-100 dark:border-white/5 flex gap-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleBack}
                  disabled={currentStep === 1 || loading}
                  className={cn(
                    "h-14 px-8 rounded-2xl text-xs font-bold border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5 transition-all active:scale-95 uppercase tracking-widest",
                    currentStep === 1 && "invisible",
                  )}
                >
                  <ChevronLeft className="w-4 h-4 mr-2" /> Previous
                </Button>

                {currentStep < 3 ? (
                  <Button
                    type="button"
                    onClick={nextStep}
                    className="flex-1 h-14 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black text-xs rounded-2xl shadow-xl shadow-slate-200 dark:shadow-none transition-all active:scale-95 group uppercase tracking-widest"
                  >
                    Continue
                    <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    disabled={loading}
                    className="flex-1 h-14 bg-primary text-white font-black text-xs rounded-2xl shadow-xl shadow-primary/20 transition-all active:scale-95 flex items-center justify-center gap-2 uppercase tracking-widest"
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
                )}
              </div>
            </form>
          </FormProvider>
        </div>
      </div>
    </div>
  );
};
