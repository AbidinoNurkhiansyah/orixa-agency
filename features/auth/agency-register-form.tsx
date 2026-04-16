"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import {
  ChevronRight,
  ChevronLeft,
  BadgeCheck,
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
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import logoImg from "@/assets/images/orixa-logo.png";
import { toast } from "sonner";
import { authService } from "@/services/auth-service";
import {
  baseSchema,
  registerSchema,
  RegisterFormValues,
} from "./agency-register/schema";
import { BrandingPanel } from "./agency-register/branding-panel";
import { StepIndicator } from "./agency-register/step-indicator";
import { StepAccount } from "./agency-register/steps/step-account";
import { StepAgency } from "./agency-register/steps/step-agency";
import { StepContact } from "./agency-register/steps/step-contact";

export function AgencyRegisterForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(baseSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
    defaultValues: {
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
      companyName: "",
      brandName: "",
      instagramLink: "",
      province: "",
      regency: "",
      district: "",
      village: "",
      address: "",
      picName: "",
      phone: "",
      picRole: "",
    },
  });

  // Ensure a clean slate for each step by clearing errors on step transition
  useEffect(() => {
    const timer = setTimeout(() => {
      form.clearErrors();
    }, 0);
    return () => clearTimeout(timer);
  }, [step, form]);

  const nextStep = async () => {
    // Define which fields to validate per step
    const stepFields: Record<number, (keyof RegisterFormValues)[]> = {
      1: ["username", "email", "password", "confirmPassword"],
      2: [
        "companyName",
        "brandName",
        "province",
        "regency",
        "district",
        "village",
        "address",
      ],
      3: ["picName", "phone", "picRole", "instagramLink"],
    };

    const fields = stepFields[step];
    if (!fields) return;

    const isValid = await form.trigger(fields);

    // Additional check: password match (not covered by baseSchema)
    if (step === 1) {
      const { password, confirmPassword } = form.getValues();
      if (password !== confirmPassword) {
        form.setError("confirmPassword", { message: "Password tidak cocok" });
        return;
      }
    }

    if (isValid) {
      setStep((prev) => prev + 1);
    }
  };

  const handleComplete = async () => {
    const values = form.getValues();
    const result = registerSchema.safeParse(values);

    if (!result.success) {
      result.error.issues.forEach((issue) => {
        const fieldName = issue.path.join(".") as keyof RegisterFormValues;
        form.setError(fieldName, { message: issue.message });
      });
      return;
    }

    setShowConfirmDialog(true);
  };

  async function performSubmission() {
    const values = form.getValues();
    setShowConfirmDialog(false);
    setIsLoading(true);
    try {
      await authService.registerAgency({
        ...values,
        company_name: values.companyName,
        brand_name: values.brandName,
        instagram_link: values.instagramLink || "",
        pic_name: values.picName,
        pic_role: values.picRole,
        password_confirmation: values.confirmPassword,
      });
      toast.success("Registration successful! Please login.");
      router.push("/auth/agency");
    } catch (error: any) {
      toast.error(error.message || "An error occurred during registration.");
      setIsLoading(false);
    }
  }

  return (
    <>
      <div className="grid lg:grid-cols-2 h-screen overflow-hidden bg-[#FDFDFF] dark:bg-[#0B0E14]">
        <BrandingPanel step={step} />

        <div className="flex flex-col items-center justify-center p-4 md:p-8 h-full relative overflow-y-auto">
          <div className="w-full max-w-md space-y-6">
            <div className="lg:hidden flex flex-col items-center mb-4 space-y-1">
              <div className="p-2 bg-primary/10 rounded-xl">
                <Image src={logoImg} alt="Orixa" width={32} height={32} />
              </div>
              <span className="text-lg font-black tracking-tighter text-slate-900 dark:text-white">
                Orixa Digital Agency
              </span>
            </div>

            <div className="space-y-4">
              <StepIndicator step={step} />
              <div className="space-y-1 text-center lg:text-left">
                <h2 className="text-2xl font-black tracking-tighter text-slate-900 dark:text-white leading-tight">
                  {step === 1
                    ? "Create Account"
                    : step === 2
                      ? "Agency Profile"
                      : "PIC Verification"}
                </h2>
              </div>
            </div>

            <Form {...form}>
              <form
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  // Strictly separate navigation from final submission
                  if (step < 3) {
                    nextStep();
                  } else {
                    handleComplete();
                  }
                }}
                className="space-y-4"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-3"
                  >
                    {step === 1 && <StepAccount form={form} />}
                    {step === 2 && <StepAgency form={form} />}
                    {step === 3 && <StepContact form={form} />}
                  </motion.div>
                </AnimatePresence>

                <div className="flex gap-3 pt-2">
                  {step > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setStep(step - 1)}
                      className="flex-1 h-12 rounded-xl text-xs font-bold hover:bg-primary hover:text-white cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4 mr-1" /> BACK
                    </Button>
                  )}

                  {step < 3 ? (
                    <Button
                      type="button"
                      onClick={nextStep}
                      className="flex-1 h-12 bg-primary text-white font-black text-xs rounded-xl shadow-lg shadow-primary/10 group cursor-pointer"
                    >
                      NEXT{" "}
                      <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  ) : (
                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="flex-1 h-12 bg-primary text-white font-black text-xs rounded-xl shadow-lg shadow-primary/10 cursor-pointer"
                    >
                      {isLoading ? (
                        <div className="w-5 h-5 border-2 border-t-white rounded-full animate-spin" />
                      ) : (
                        <span className="flex items-center gap-2">
                          COMPLETE <BadgeCheck className="w-4 h-4" />
                        </span>
                      )}
                    </Button>
                  )}
                </div>

                {step === 1 && (
                  <div className="text-center pt-1">
                    <p className="text-xs text-slate-500 font-medium">
                      Already have an account?{" "}
                      <Link
                        href="/auth/agency"
                        className="text-primary font-black hover:underline underline-offset-4"
                      >
                        Login Now
                      </Link>
                    </p>
                  </div>
                )}
              </form>
            </Form>
          </div>
        </div>
      </div>

      <AlertDialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <AlertDialogContent className="bg-white dark:bg-[#0B0E14] border-slate-200 dark:border-white/10 rounded-3xl max-w-[400px]">
          <AlertDialogHeader className="space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-7 h-7 text-primary" />
            </div>
            <div className="space-y-2 text-center">
              <AlertDialogTitle className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                Final Confirmation
              </AlertDialogTitle>
              <AlertDialogDescription className="text-slate-500 dark:text-slate-400 font-medium text-sm leading-relaxed px-4">
                By completing this registration, you agree that all business
                data provided is accurate. Are you sure you want to proceed?
              </AlertDialogDescription>
            </div>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex gap-3 mt-6">
            <AlertDialogCancel className="flex-1 h-12 rounded-xl text-xs font-bold border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5 cursor-pointer">
              REVIEW DATA
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={performSubmission}
              className="flex-1 h-12 bg-primary hover:brightness-110 text-white font-black text-xs rounded-xl shadow-lg shadow-primary/20 cursor-pointer"
            >
              YES, REGISTER
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
