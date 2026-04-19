"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { agencyService } from "@/services/agency-service";
import { toast } from "sonner";
import { useQueryClient, useQuery } from "@tanstack/react-query";
import {
  Loader2,
  ArrowLeft,
  User as UserIcon,
  Mail,
  Lock,
  Phone,
  MapPin,
  Eye,
  EyeOff,
} from "lucide-react";
import { User } from "@/types";
import { locationService } from "@/services/location-service";
import { LocationCombobox } from "@/components/ui/location-combobox";
import { useEffect, useCallback, useRef } from "react";

const adminSchema = z.object({
  username: z.string().min(3, "Full name must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Must contain at least one uppercase letter")
    .regex(/[0-9]/, "Must contain at least one number")
    .regex(/[^A-Za-z0-9]/, "Must contain at least one special character")
    .optional()
    .or(z.literal("")),
  whatsapp: z.string().min(10, "WhatsApp number must be at least 10 digits"),
  province: z.string().min(1, "Province is required"),
  regency: z.string().min(1, "City/Regency is required"),
  district: z.string().min(1, "District is required"),
  village: z.string().min(1, "Village is required"),
  address: z.string().min(5, "Address must be at least 5 characters"),
  status: z.enum(["ACTIVE", "SUSPENDED"]),
});

type AdminFormValues = z.infer<typeof adminSchema>;

interface AdminFormContentProps {
  onClose: () => void;
  initialData?: User | null;
}

export const AdminFormContent = ({
  onClose,
  initialData,
}: AdminFormContentProps) => {
  const isEdit = !!initialData;
  const queryClient = useQueryClient();
  const [loading, setLoading] = React.useState(false);
  const [showPassword, setShowPassword] = React.useState(false);
  const debounceTimers = useRef<Record<string, NodeJS.Timeout>>({});

  const form = useForm<AdminFormValues>({
    resolver: zodResolver(adminSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
      whatsapp: "",
      province: "",
      regency: "",
      district: "",
      village: "",
      address: "",
      status: "ACTIVE",
    },
  });

  const handleChange = useCallback(
    (fieldName: string, fieldOnChange: (...event: any[]) => void) =>
      (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        fieldOnChange(e);
        if (debounceTimers.current[fieldName]) {
          clearTimeout(debounceTimers.current[fieldName]);
        }
        form.clearErrors(fieldName as any);
        debounceTimers.current[fieldName] = setTimeout(() => {
          form.trigger(fieldName as any);
        }, 800);
      },
    [form],
  );

  // Watch location fields
  const selectedProvince = form.watch("province");
  const selectedRegency = form.watch("regency");
  const selectedDistrict = form.watch("district");

  // Location Queries
  const { data: provinces } = useQuery({
    queryKey: ["provinces"],
    queryFn: () => locationService.getProvinces(),
  });

  const provinceCode = provinces?.data?.find(
    (p) => p.name === selectedProvince,
  )?.code;

  const { data: regencies, isLoading: isLoadingRegencies } = useQuery({
    queryKey: ["regencies", provinceCode],
    queryFn: () => locationService.getRegencies(provinceCode!),
    enabled: !!provinceCode,
  });

  const regencyCode = regencies?.data?.find(
    (r) => r.name === selectedRegency,
  )?.code;

  const { data: districts, isLoading: isLoadingDistricts } = useQuery({
    queryKey: ["districts", regencyCode],
    queryFn: () => locationService.getDistricts(regencyCode!),
    enabled: !!regencyCode,
  });

  const districtCode = districts?.data?.find(
    (d) => d.name === selectedDistrict,
  )?.code;

  const { data: villages, isLoading: isLoadingVillages } = useQuery({
    queryKey: ["villages", districtCode],
    queryFn: () => locationService.getVillages(districtCode!),
    enabled: !!districtCode,
  });

  // Reset children on parent change
  useEffect(() => {
    const subscription = form.watch((value, { name, type }) => {
      if (type !== "change") return;

      if (name === "province") {
        form.setValue("regency", "");
        form.setValue("district", "");
        form.setValue("village", "");
      } else if (name === "regency") {
        form.setValue("district", "");
        form.setValue("village", "");
      } else if (name === "district") {
        form.setValue("village", "");
      }
    });
    return () => subscription.unsubscribe();
  }, [form]);

  React.useEffect(() => {
    if (initialData) {
      form.reset({
        username: initialData.username,
        email: initialData.email,
        password: "",
        whatsapp: (initialData as any).whatsapp || "",
        province: (initialData as any).province || "",
        regency: (initialData as any).regency || "",
        district: (initialData as any).district || "",
        village: (initialData as any).village || "",
        address: (initialData as any).address || "",
        status: initialData.status as any,
      });
    } else {
      form.reset({
        username: "",
        email: "",
        password: "",
        whatsapp: "",
        province: "",
        regency: "",
        district: "",
        village: "",
        address: "",
        status: "ACTIVE",
      });
    }
  }, [initialData, form]);

  const onSubmit = async (values: AdminFormValues) => {
    try {
      setLoading(true);
      if (isEdit && initialData) {
        const payload = { ...values };
        if (!payload.password) delete (payload as any).password;
        await agencyService.updatePic(initialData.user_id, payload);
        toast.success("Admin updated successfully");
      } else {
        if (!values.password) {
          form.setError("password", {
            message: "Password is required for new admin",
          });
          setLoading(false);
          return;
        }
        await agencyService.createPic(values);
        toast.success("Admin created successfully");
      }
      queryClient.invalidateQueries({ queryKey: ["agency-pics"] });
      onClose();
    } catch (error: any) {
      toast.error(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl shadow-sm overflow-hidden p-1">
      {/* Header */}
      <div className="p-4 flex items-center gap-4 border-b border-slate-100 dark:border-white/5">
        <Button
          type="button"
          variant="ghost"
          onClick={onClose}
          className="h-9 w-9 p-0 rounded-xl hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            {isEdit ? "Edit Admin" : "Add New Admin"}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {isEdit
              ? "Update the admin details below. Leave password empty to keep current."
              : "Fill in the details below to register a new admin staff."}
          </p>
        </div>
      </div>

      {/* Form Content */}
      <div className="p-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Personal Information */}
            <div className="space-y-4">
              <h3 className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 dark:text-slate-500">
                Personal Information
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel className="text-[10px] font-black uppercase tracking-wider ml-1">
                        Full Name
                      </FormLabel>
                      <div className="relative group">
                        <UserIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                        <FormControl>
                          <Input
                            placeholder="Enter Your Full Name"
                            {...field}
                            onChange={handleChange(field.name, field.onChange)}
                            className="pl-10 h-10 rounded-xl text-xs bg-white dark:bg-white/5 border-slate-200 dark:border-white/10"
                          />
                        </FormControl>
                      </div>
                      <FormMessage className="text-[9px]" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel className="text-[10px] font-black uppercase tracking-wider ml-1">
                        Email
                      </FormLabel>
                      <div className="relative group">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                        <FormControl>
                          <Input
                            placeholder="cth. orixa@agency.com"
                            {...field}
                            onChange={handleChange(field.name, field.onChange)}
                            className="pl-10 h-10 rounded-xl text-xs bg-white dark:bg-white/5 border-slate-200 dark:border-white/10"
                          />
                        </FormControl>
                      </div>
                      <FormMessage className="text-[9px]" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel className="text-[10px] font-black uppercase tracking-wider ml-1">
                        Password {isEdit && "(Optional)"}
                      </FormLabel>
                      <div className="relative group">
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                        <FormControl>
                          <Input
                            type={showPassword ? "text" : "password"}
                            placeholder="••••••••"
                            {...field}
                            onChange={handleChange(field.name, field.onChange)}
                            className="pl-10 pr-10 h-10 rounded-xl text-xs bg-white dark:bg-white/5 border-slate-200 dark:border-white/10"
                          />
                        </FormControl>
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors cursor-pointer"
                        >
                          {showPassword ? (
                            <EyeOff className="h-3.5 w-3.5" />
                          ) : (
                            <Eye className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                      <FormMessage className="text-[9px]" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="whatsapp"
                  render={({ field }) => {
                    const formatPhone = (val: string) =>
                      val.replace(/(\d{4})(?=\d)/g, "$1-");
                    return (
                      <FormItem className="space-y-1">
                        <FormLabel className="text-[10px] font-black uppercase tracking-wider ml-1">
                          No. WhatsApp
                        </FormLabel>
                        <div className="relative group">
                          <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                          <FormControl>
                            <Input
                              placeholder="0812-3456-7890"
                              value={formatPhone(field.value || "")}
                              onChange={(e) => {
                                const raw = e.target.value
                                  .replace(/[^0-9]/g, "")
                                  .slice(0, 12);
                                field.onChange(raw);
                                if (debounceTimers.current[field.name]) {
                                  clearTimeout(
                                    debounceTimers.current[field.name],
                                  );
                                }
                                form.clearErrors(field.name);
                                debounceTimers.current[field.name] = setTimeout(
                                  () => {
                                    form.trigger(field.name);
                                  },
                                  800,
                                );
                              }}
                              className="pl-10 h-10 rounded-xl text-xs bg-white dark:bg-white/5 border-slate-200 dark:border-white/10"
                            />
                          </FormControl>
                        </div>
                        <FormMessage className="text-[9px]" />
                      </FormItem>
                    );
                  }}
                />
              </div>
            </div>

            {/* Address Section */}
            <div className="space-y-4">
              <h3 className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 dark:text-slate-500">
                Address
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="province"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel className="text-[10px] font-black uppercase tracking-wider ml-1">
                        Province
                      </FormLabel>
                      <FormControl>
                        <LocationCombobox
                          value={field.value || ""}
                          onChange={(val) => {
                            field.onChange(val);
                            if (form.formState.errors.province) {
                              form.trigger("province");
                            }
                          }}
                          options={provinces?.data || []}
                          placeholder="Select Province"
                        />
                      </FormControl>
                      <FormMessage className="text-[9px]" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="regency"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel className="text-[10px] font-black uppercase tracking-wider ml-1">
                        City / Regency
                      </FormLabel>
                      <FormControl>
                        <LocationCombobox
                          value={field.value || ""}
                          onChange={(val) => {
                            field.onChange(val);
                            if (form.formState.errors.regency) {
                              form.trigger("regency");
                            }
                          }}
                          options={regencies?.data || []}
                          placeholder="Select Regency"
                          disabled={!selectedProvince}
                          isLoading={isLoadingRegencies}
                        />
                      </FormControl>
                      <FormMessage className="text-[9px]" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="district"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel className="text-[10px] font-black uppercase tracking-wider ml-1">
                        District
                      </FormLabel>
                      <FormControl>
                        <LocationCombobox
                          value={field.value || ""}
                          onChange={(val) => {
                            field.onChange(val);
                            if (form.formState.errors.district) {
                              form.trigger("district");
                            }
                          }}
                          options={districts?.data || []}
                          placeholder="Select District"
                          disabled={!selectedRegency}
                          isLoading={isLoadingDistricts}
                        />
                      </FormControl>
                      <FormMessage className="text-[9px]" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="village"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel className="text-[10px] font-black uppercase tracking-wider ml-1">
                        Village
                      </FormLabel>
                      <FormControl>
                        <LocationCombobox
                          value={field.value || ""}
                          onChange={(val) => {
                            field.onChange(val);
                            if (form.formState.errors.village) {
                              form.trigger("village");
                            }
                          }}
                          options={villages?.data || []}
                          placeholder="Select Village"
                          disabled={!selectedDistrict}
                          isLoading={isLoadingVillages}
                        />
                      </FormControl>
                      <FormMessage className="text-[9px]" />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem className="space-y-1">
                    <FormLabel className="text-[10px] font-black uppercase tracking-wider ml-1">
                      Detailed Address
                    </FormLabel>
                    <div className="relative group">
                      <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                      <FormControl>
                        <Input
                          placeholder="Street name, house number, etc..."
                          {...field}
                          onChange={handleChange(field.name, field.onChange)}
                          className="pl-10 h-10 rounded-xl text-xs bg-white dark:bg-white/5 border-slate-200 dark:border-white/10"
                        />
                      </FormControl>
                    </div>
                    <FormMessage className="text-[9px]" />
                  </FormItem>
                )}
              />
            </div>

            {/* Status (only when editing) */}
            {isEdit && (
              <div className="space-y-4">
                <h3 className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 dark:text-slate-500">
                  Account Status
                </h3>
                <FormField
                  control={form.control}
                  name="status"
                  render={({ field }) => (
                    <FormItem className="space-y-1 max-w-xs">
                      <FormLabel className="text-[10px] font-black uppercase tracking-wider ml-1">
                        Status
                      </FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        value={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="rounded-xl border-slate-200 dark:border-white/10 h-10 text-xs bg-white dark:bg-white/5">
                            <SelectValue placeholder="Select status" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="rounded-xl border-slate-100 dark:border-white/10 shadow-xl">
                          <SelectItem
                            value="ACTIVE"
                            className="text-xs font-medium"
                          >
                            Active
                          </SelectItem>
                          <SelectItem
                            value="SUSPENDED"
                            className="text-xs font-medium"
                          >
                            Inactive
                          </SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage className="text-[9px]" />
                    </FormItem>
                  )}
                />
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-white/5">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="h-10 rounded-xl px-6 font-bold text-xs uppercase tracking-widest border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5 cursor-pointer"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={loading}
                className="h-10 rounded-xl px-8 font-black text-xs uppercase tracking-widest bg-primary text-white shadow-lg shadow-primary/20 cursor-pointer"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                ) : null}
                {isEdit ? "Update Admin" : "Add Admin"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
};
