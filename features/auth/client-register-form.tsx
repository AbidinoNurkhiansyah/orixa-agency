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
} from "./client-register/schema";
import { BrandingPanel } from "./client-register/branding-panel";
import { StepIndicator } from "./client-register/step-indicator";
import { StepAccount } from "./client-register/steps/step-account";
import { StepClient } from "./client-register/steps/step-client";
import { StepContact } from "./client-register/steps/step-contact";

export function ClientRegisterForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(baseSchema),
    mode: "onSubmit",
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

  // Clear errors manually when step transitions so we start clean
  useEffect(() => {
    form.clearErrors();
  }, [step, form]);

  const nextStep = async () => {
    // Define which fields to validate per step
    const stepFields: Record<number, (keyof RegisterFormValues)[]> = {
      1: ["username", "email", "password", "confirmPassword"],
      2: ["companyName", "brandName", "instagramLink", "address", "description"],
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

  async function handleComplete() {
    const values = form.getValues();

    // Validate all fields with the full schema before submitting
    const result = registerSchema.safeParse(values);
    if (!result.success) {
      console.log("Validation Failed in handleComplete:", result.error.issues);
      result.error.issues.forEach((issue) => {
        const fieldName = issue.path.join(".") as keyof RegisterFormValues;
        form.setError(fieldName, { message: issue.message });
      });
      return;
    }
    
    setShowConfirmDialog(true);
  }

  async function confirmSubmit() {
    const values = form.getValues();
    setShowConfirmDialog(false);
    setIsLoading(true);
    try {
      await authService.registerClient({
        ...values,
        email: `${values.email}@gmail.com`,
        company_name: values.companyName,
        brand_name: values.brandName,
        instagram_link: values.instagramLink || "",
        pic_name: values.picName,
        pic_role: values.picRole,
        password_confirmation: values.confirmPassword,
      });
      toast.success("Registration successful! Please login.");
      router.push("/auth/client");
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
              <h2 className="text-2xl font-black tracking-tighter text-slate-900 dark:text-white leading-tight">
                {step === 1
                  ? "Create Account"
                  : step === 2
                    ? "Client Profile"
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
                  {step === 2 && <StepClient form={form} />}
                  {step === 3 && <StepContact form={form} />}
                </motion.div>
              </AnimatePresence>

              <div className="flex gap-3 pt-2">
                {step > 1 && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep(step - 1)}
                    className="flex-1 h-12 rounded-xl text-xs font-bold cursor-pointer"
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
                      href="/auth/client"
                      className="text-primary font-black hover:underline underline-offset-4"
                    >
                      Login Now
                    </Link>
                  </p>
                </div>
              )}
            </form>
          </Form>

          <AlertDialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
            <AlertDialogContent className="rounded-2xl max-w-sm">
              <AlertDialogHeader>
                <AlertDialogTitle className="font-black">Submit Registration?</AlertDialogTitle>
                <AlertDialogDescription className="text-xs text-slate-500">
                  Please confirm that all the information you provided is correct. A verification email will be sent or registration will be reviewed immediately.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className="rounded-xl h-10 text-xs font-bold cursor-pointer">Review Again</AlertDialogCancel>
                <AlertDialogAction onClick={confirmSubmit} className="rounded-xl h-10 text-xs font-bold bg-primary text-white hover:bg-primary/90 cursor-pointer">
                  Yes, Submit Now
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </div>
  );
}

