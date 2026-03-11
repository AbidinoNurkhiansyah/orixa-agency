import { UseFormReturn } from "react-hook-form";
import { RegisterFormValues } from "../schema";

export interface StepProps {
  form: UseFormReturn<RegisterFormValues>;
}
