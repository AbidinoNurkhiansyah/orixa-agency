"use client";

import { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import {
  ChevronRight,
  ChevronLeft,
  BadgeCheck,
  Lock,
  Building2,
  User,
} from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import logoImg from "@/assets/images/orixa-logo.png";
import { toast } from "sonner";
import { authService } from "@/services/auth-service";
import {
  registerSchema,
  step1Schema,
  step2Schema,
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

  const form = useForm<RegisterFormValues>({
    defaultValues: {
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
      companyName: "",
      brandName: "",
      instagramLink: "",
      address: "",
      description: "",
      picName: "",
      phone: "",
      picRole: "",
    },
  });

  // Clear errors whenever step changes — runs AFTER Controller fields mount
  const prevStepRef = useRef(step);
  useEffect(() => {
    if (prevStepRef.current !== step) {
      form.clearErrors();
      prevStepRef.current = step;
    }
  }, [step, form]);

  const nextStep = async () => {
    const values = form.getValues();
    const stepSchema = step === 1 ? step1Schema : step2Schema;
    const result = stepSchema.safeParse(values);

    if (result.success) {
      // Full reset of form state (errors, touched, dirty, isSubmitted)
      // while keeping user-entered values intact
      form.reset(values, {
        keepValues: true,
        keepDefaultValues: true,
      });
      setStep((prev) => prev + 1);
    } else {
      // Reset first, then set only current step's errors
      form.reset(values, {
        keepValues: true,
        keepDefaultValues: true,
      });
      result.error.issues.forEach((issue) => {
        const fieldName = issue.path.join(".") as keyof RegisterFormValues;
        form.setError(fieldName, { message: issue.message });
      });
    }
  };

  async function onSubmit() {
    const values = form.getValues();

    // Validate all fields with the full schema before submitting
    const result = registerSchema.safeParse(values);
    if (!result.success) {
      result.error.issues.forEach((issue) => {
        const fieldName = issue.path.join(".") as keyof RegisterFormValues;
        form.setError(fieldName, { message: issue.message });
      });
      return;
    }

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
              <div className="inline-flex items-center gap-2 px-2 py-1 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 text-[9px] font-black uppercase tracking-[0.2em]">
                {step === 1 && <Lock className="w-3 h-3" />}
                {step === 2 && <Building2 className="w-3 h-3" />}
                {step === 3 && <User className="w-3 h-3" />}
                Step {step} of 3:{" "}
                {step === 1 ? "Account" : step === 2 ? "Agency" : "Contact"}
              </div>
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
                if (step < 3) {
                  nextStep();
                } else {
                  onSubmit();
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
                    className="flex-1 h-12 rounded-xl text-xs font-bold"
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
                    className="flex-1 h-12 bg-primary text-white font-black text-xs rounded-xl shadow-lg shadow-primary/10"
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
                <div className="text-center space-y-2 pt-1">
                  <p className="text-[10px] text-slate-500 font-medium tracking-tight">
                    By registering, you agree to our{" "}
                    <Link
                      href="#"
                      className="text-primary hover:underline font-bold"
                    >
                      Terms
                    </Link>
                  </p>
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
  );
}

