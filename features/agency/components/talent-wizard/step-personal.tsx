"use client";

import { useFormContext } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { nicheService } from "@/services/niche-service";
import { occupationService } from "@/services/occupation-service";
import { locationService } from "@/services/location-service";
import { uploadService } from "@/services/upload-service";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import {
  X,
  Plus,
  Loader2,
  Upload,
  QrCode,
  CreditCard,
  CheckCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import React, { useState, useEffect, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Separator } from "@/components/ui/separator";

export const StepPersonal = () => {
  const { control, setValue, watch } = useFormContext();
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newJobName, setNewJobName] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const profilePhotoInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);

  const selectedProvince = watch("province");
  const selectedRegency = watch("regency");
  const selectedDistrict = watch("district");
  const payoutQrPath = watch("payout_qr_path");
  const profilePhotoPath = watch("profile_photo_path");

  // Determine payout method initial state
  const [payoutMethod, setPayoutMethod] = useState<"bank" | "qr">(
    payoutQrPath ? "qr" : "bank",
  );
  const [qrUrl, setQrUrl] = useState<string | null>(null);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);

  // Set initial QR URL if available
  useEffect(() => {
    if (payoutQrPath && !qrUrl) {
      if (payoutQrPath.startsWith("http")) {
        setQrUrl(payoutQrPath);
      } else {
        const storageUrl =
          process.env.NEXT_PUBLIC_API_URL?.replace("/api", "/storage") ||
          "http://127.0.0.1:8000/storage";
        setQrUrl(`${storageUrl}/${payoutQrPath}`);
      }
    }
  }, [payoutQrPath, qrUrl]);

  // Set initial profile photo URL if available
  useEffect(() => {
    if (profilePhotoPath && !photoUrl) {
      if (profilePhotoPath.startsWith("http")) {
        setPhotoUrl(profilePhotoPath);
      } else {
        const storageUrl =
          process.env.NEXT_PUBLIC_API_URL?.replace("/api", "/storage") ||
          "http://127.0.0.1:8000/storage";
        setPhotoUrl(`${storageUrl}/${profilePhotoPath}`);
      }
    }
  }, [profilePhotoPath, photoUrl]);

  const handleProfilePhotoUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      toast.error("File size is too large. Maximum size is 2MB.");
      if (profilePhotoInputRef.current) profilePhotoInputRef.current.value = "";
      return;
    }
    try {
      setIsUploadingPhoto(true);
      const res = await uploadService.uploadFile(file, "profile-photos");
      setValue("profile_photo_path", res.path);
      setPhotoUrl(res.url);
      toast.success("Profile photo uploaded!");
    } catch (error: any) {
      toast.error(error.message || "Upload failed");
    } finally {
      setIsUploadingPhoto(false);
    }
  };

  const handleRemovePhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    setValue("profile_photo_path", "");
    setPhotoUrl(null);
    if (profilePhotoInputRef.current) profilePhotoInputRef.current.value = "";
  };

  const { data: niches } = useQuery({
    queryKey: ["niches"],
    queryFn: () => nicheService.getAll(),
  });

  const { data: occupations, isLoading: isLoadingOccupations } = useQuery({
    queryKey: ["occupations"],
    queryFn: () => occupationService.getAll(),
  });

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

  // Watch for changes to reset children
  useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === "province") {
        setValue("regency", "");
        setValue("district", "");
        setValue("village", "");
      } else if (name === "regency") {
        setValue("district", "");
        setValue("village", "");
      } else if (name === "district") {
        setValue("village", "");
      }
    });
    return () => subscription.unsubscribe();
  }, [watch, setValue]);

  const createOccupationMutation = useMutation({
    mutationFn: (name: string) => occupationService.create(name),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["occupations"] });
      setValue("job", data.name);
      setIsDialogOpen(false);
      setNewJobName("");
      toast.success("New occupation added!");
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to add occupation");
    },
  });

  const handleCreateJob = () => {
    if (!newJobName.trim()) return;
    createOccupationMutation.mutate(newJobName.trim());
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    console.log("📂 File upload triggered:", file?.name, file?.size);
    if (!file) return;

    // Validation: Max 2MB
    if (file.size > 2 * 1024 * 1024) {
      toast.error("File size is too large. Maximum size is 2MB.");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    try {
      setIsUploading(true);
      const res = await uploadService.uploadFile(file, "payout-qrs");
      setValue("payout_qr_path", res.path);
      setQrUrl(res.url); // Use the URL from backend for immediate preview
      toast.success("QR Code uploaded successfully");
    } catch (error: any) {
      toast.error(error.message || "Upload failed");
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemoveQr = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent triggering file input
    setValue("payout_qr_path", "");
    setQrUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Photo (left) + Name & Age (right) */}
        <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Left: Profile Photo */}
          <div
            onClick={() => profilePhotoInputRef.current?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            onDrop={async (e) => {
              e.preventDefault();
              e.stopPropagation();
              const file = e.dataTransfer.files?.[0];
              if (file && file.type.startsWith("image/")) {
                const event = { target: { files: [file] } } as any;
                handleProfilePhotoUpload(event);
              }
            }}
            className={cn(
              "relative w-full h-40 rounded-2xl border-2 border-dashed cursor-pointer transition-all overflow-hidden group flex items-center justify-center",
              photoUrl
                ? "border-emerald-200 dark:border-emerald-500/20 bg-emerald-50/30 dark:bg-emerald-500/5"
                : "border-slate-200 dark:border-white/10 bg-slate-50/50 dark:bg-white/5 hover:border-primary/50 hover:bg-primary/5",
            )}
          >
            <input
              type="file"
              ref={profilePhotoInputRef}
              onChange={handleProfilePhotoUpload}
              className="hidden"
              accept="image/*"
            />

            {isUploadingPhoto ? (
              <Loader2 className="w-6 h-6 animate-spin text-primary" />
            ) : photoUrl ? (
              <>
                <img
                  src={photoUrl}
                  alt="Profile Photo"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Upload className="w-5 h-5 text-white" />
                </div>
                <button
                  type="button"
                  onClick={handleRemovePhoto}
                  className="absolute -top-1.5 -right-1.5 p-1 bg-red-500 hover:bg-red-600 text-white rounded-full shadow-lg transition-colors z-10"
                >
                  <X className="w-3 h-3" />
                </button>
              </>
            ) : (
              <div className="flex flex-col items-center gap-1 text-slate-400 group-hover:text-primary transition-colors">
                <Upload className="w-5 h-5" />
                <span className="text-[9px] font-bold uppercase tracking-wider">
                  Upload Photo
                </span>
              </div>
            )}
          </div>

          {/* Right: Full Name & Age stacked */}
          <div className="flex flex-col gap-4">
            <FormField
              control={control}
              name="full_name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                    Full Name
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter your full name"
                      className="rounded-xl h-12 bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 shadow-sm"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-[10px]" />
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name="age"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                    Age
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="25"
                      className="rounded-xl h-12 bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 shadow-sm"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-[10px]" />
                </FormItem>
              )}
            />
          </div>
        </div>

        <FormField
          control={control}
          name="niche"
          render={({ field }) => (
            <FormItem className="md:col-span-3">
              <FormLabel className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Niches / Categories (Select multiple)
              </FormLabel>
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2 p-3 rounded-xl bg-slate-50/50 dark:bg-white/5 border border-slate-200 dark:border-white/10 min-h-12">
                  {field.value?.length > 0 ? (
                    field.value.map((item: string) => (
                      <Badge
                        key={item}
                        variant="secondary"
                        className="pl-3 pr-1 py-1 rounded-lg bg-white dark:bg-white/10 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 flex items-center gap-1 group"
                      >
                        {item}
                        <button
                          type="button"
                          onClick={() => {
                            const newValue = field.value.filter(
                              (v: string) => v !== item,
                            );
                            field.onChange(newValue);
                          }}
                          className="p-0.5 hover:bg-slate-100 dark:hover:bg-white/20 rounded-md transition-colors"
                        >
                          <X className="w-3 h-3 cursor-pointer" />
                        </button>
                      </Badge>
                    ))
                  ) : (
                    <span className="text-sm text-slate-400">
                      No niches selected...
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                  {niches?.map((n) => {
                    const isSelected = field.value?.includes(n.name);
                    return (
                      <button
                        key={n.niche_id}
                        type="button"
                        onClick={() => {
                          const newValue = isSelected
                            ? field.value.filter((v: string) => v !== n.name)
                            : [...(field.value || []), n.name];
                          field.onChange(newValue);
                        }}
                        className={cn(
                          "px-3 py-2 rounded-xl text-xs font-medium text-left border cursor-pointer",
                          isSelected
                            ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-transparent shadow-md"
                            : "bg-white dark:bg-white/5 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20",
                        )}
                      >
                        {n.name}
                      </button>
                    );
                  })}
                </div>
              </div>
              <FormMessage className="text-[10px]" />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="job"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Job / Occupation
              </FormLabel>
              <Select
                onValueChange={(val) => {
                  if (val === "ADD_NEW") {
                    setIsDialogOpen(true);
                  } else {
                    field.onChange(val);
                  }
                }}
                value={field.value}
              >
                <FormControl>
                  <SelectTrigger className="w-full rounded-xl h-12 bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 shadow-sm cursor-pointer">
                    <SelectValue
                      placeholder={
                        isLoadingOccupations ? "Loading..." : "Select Job"
                      }
                    />
                  </SelectTrigger>
                </FormControl>
                <SelectContent position="popper" className="rounded-xl">
                  {occupations?.map((item) => (
                    <SelectItem key={item.id} value={item.name}>
                      {item.name}
                    </SelectItem>
                  ))}
                  <Separator className="my-1" />
                  <SelectItem
                    value="ADD_NEW"
                    className="text-primary font-bold"
                  >
                    <div className="flex items-center gap-2">
                      <Plus className="w-4 h-4" />
                      Add New Occupation
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
              <FormMessage className="text-[10px]" />
            </FormItem>
          )}
        />

        {/* Dialog for adding new occupation */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="rounded-2xl">
            <DialogHeader>
              <DialogTitle>Add New Occupation</DialogTitle>
            </DialogHeader>
            <div className="py-4">
              <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 block">
                Occupation Name
              </FormLabel>
              <Input
                placeholder="e.g. Travel Blogger"
                value={newJobName}
                onChange={(e) => setNewJobName(e.target.value)}
                className="rounded-xl h-12"
              />
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setIsDialogOpen(false)}
                className="rounded-xl cursor-pointer hover:bg-slate-500 hover:text-white hover:border-slate-500 transition-colors"
              >
                Cancel
              </Button>
              <Button
                onClick={handleCreateJob}
                disabled={
                  createOccupationMutation.isPending || !newJobName.trim()
                }
                className="rounded-xl bg-primary text-white hover:bg-primary/90 cursor-pointer"
              >
                {createOccupationMutation.isPending ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  "Add Occupation"
                )}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <FormField
          control={control}
          name="marital_status"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Marital Status
              </FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger className="w-full rounded-xl h-12 bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 shadow-sm cursor-pointer">
                    <SelectValue placeholder="Select Status" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent position="popper" className="rounded-xl">
                  <SelectItem value="single">Single</SelectItem>
                  <SelectItem value="married">Married</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage className="text-[10px]" />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="gender"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Gender
              </FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger className="w-full rounded-xl h-12 bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 shadow-sm cursor-pointer">
                    <SelectValue placeholder="Select Gender" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent position="popper" className="rounded-xl">
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female_non_hijab">
                    Female (Non-Hijab)
                  </SelectItem>
                  <SelectItem value="female_hijab">Female (Hijab)</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage className="text-[10px]" />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="province"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Province
              </FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger className="w-full rounded-xl h-12 bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 shadow-sm cursor-pointer">
                    <SelectValue placeholder="Select Province" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent position="popper" className="rounded-xl">
                  {provinces?.data?.map((p) => (
                    <SelectItem key={p.code} value={p.name}>
                      {p.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage className="text-[10px]" />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="regency"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                City / Regency
              </FormLabel>
              <Select
                onValueChange={field.onChange}
                value={field.value}
                disabled={!selectedProvince}
              >
                <FormControl>
                  <SelectTrigger className="w-full rounded-xl h-12 bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 shadow-sm cursor-pointer">
                    <SelectValue
                      placeholder={
                        isLoadingRegencies ? "Loading..." : "Select Regency"
                      }
                    />
                  </SelectTrigger>
                </FormControl>
                <SelectContent position="popper" className="rounded-xl">
                  {regencies?.data?.map((r) => (
                    <SelectItem key={r.code} value={r.name}>
                      {r.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage className="text-[10px]" />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="district"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                District
              </FormLabel>
              <Select
                onValueChange={field.onChange}
                value={field.value}
                disabled={!selectedRegency}
              >
                <FormControl>
                  <SelectTrigger className="w-full rounded-xl h-12 bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 shadow-sm cursor-pointer">
                    <SelectValue
                      placeholder={
                        isLoadingDistricts ? "Loading..." : "Select District"
                      }
                    />
                  </SelectTrigger>
                </FormControl>
                <SelectContent position="popper" className="rounded-xl">
                  {districts?.data?.map((d) => (
                    <SelectItem key={d.code} value={d.name}>
                      {d.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage className="text-[10px]" />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="village"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Village / Sub-district
              </FormLabel>
              <Select
                onValueChange={field.onChange}
                value={field.value}
                disabled={!selectedDistrict}
              >
                <FormControl>
                  <SelectTrigger className="w-full rounded-xl h-12 bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 shadow-sm cursor-pointer">
                    <SelectValue
                      placeholder={
                        isLoadingVillages ? "Loading..." : "Select Village"
                      }
                    />
                  </SelectTrigger>
                </FormControl>
                <SelectContent position="popper" className="rounded-xl">
                  {villages?.data?.map((v) => (
                    <SelectItem key={v.code} value={v.name}>
                      {v.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage className="text-[10px]" />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="domicile"
          render={({ field }) => (
            <FormItem className="md:col-span-2">
              <FormLabel className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Detailed Address
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="Street name, house number, etc..."
                  className="rounded-xl h-12 bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 shadow-sm"
                  {...field}
                  value={field.value ?? ""}
                />
              </FormControl>
              <FormMessage className="text-[10px]" />
            </FormItem>
          )}
        />

        {/* Payout Information Section */}
        <div className="md:col-span-3 space-y-4 pt-4 border-t border-slate-100 dark:border-white/5">
          <FormLabel className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
            Payout Information
          </FormLabel>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="grid grid-cols-1 gap-4">
              <FormField
                control={control}
                name="payout_name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Account Holder Name (Atas Nama)
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter account holder name"
                        className="rounded-xl h-11 bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 shadow-sm"
                        {...field}
                        value={field.value ?? ""}
                      />
                    </FormControl>
                    <FormMessage className="text-[10px]" />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-3">
                <FormField
                  control={control}
                  name="payout_bank"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        Bank / E-Wallet
                      </FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="w-full rounded-xl h-11 bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 shadow-sm cursor-pointer">
                            <SelectValue placeholder="Select" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="rounded-xl">
                          <SelectItem value="BCA">BCA</SelectItem>
                          <SelectItem value="BNI">BNI</SelectItem>
                          <SelectItem value="BRI">BRI</SelectItem>
                          <SelectItem value="Mandiri">Mandiri</SelectItem>
                          <SelectItem value="BSI">BSI</SelectItem>
                          <SelectItem value="Permata">Permata</SelectItem>
                          <SelectItem value="CIMB">CIMB Niaga</SelectItem>
                          <Separator className="my-1" />
                          <SelectItem value="Gopay">Gopay</SelectItem>
                          <SelectItem value="OVO">OVO</SelectItem>
                          <SelectItem value="Dana">Dana</SelectItem>
                          <SelectItem value="ShopeePay">ShopeePay</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage className="text-[10px]" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={control}
                  name="payout_account_number"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        Account/Wallet Number
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g. 12345678"
                          className="rounded-xl h-11 bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 shadow-sm"
                          {...field}
                          value={field.value ?? ""}
                        />
                      </FormControl>
                      <FormMessage className="text-[10px]" />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <div className="space-y-2">
              <FormLabel className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Upload Payment QR (Optional)
              </FormLabel>
              <div
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
                onDrop={async (e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  const file = e.dataTransfer.files?.[0];
                  if (file && file.type.startsWith("image/")) {
                    const event = { target: { files: [file] } } as any;
                    handleFileUpload(event);
                  }
                }}
                className={cn(
                  "relative flex flex-col items-center justify-center border-2 border-dashed rounded-2xl h-32 cursor-pointer transition-all gap-2 group",
                  payoutQrPath
                    ? "bg-green-50/30 dark:bg-green-500/5 border-green-200 dark:border-green-500/20"
                    : "bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 hover:border-primary/50 hover:bg-primary/5 dark:hover:bg-primary/5 shadow-sm",
                )}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  className="hidden"
                  accept="image/*"
                />

                {isUploading ? (
                  <div className="flex flex-col items-center gap-2 text-xs text-slate-500">
                    <Loader2 className="w-6 h-6 animate-spin text-primary" />
                    <span className="font-medium animate-pulse">
                      Uploading...
                    </span>
                  </div>
                ) : qrUrl ? (
                  <div className="relative w-full h-full flex items-center justify-center p-2">
                    <img
                      src={qrUrl}
                      alt="Payment QR Preview"
                      className="max-h-full max-w-full object-contain shadow-sm"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-2xl">
                      <span className="text-white text-[10px] font-bold uppercase tracking-wider">
                        Change Photo
                      </span>
                    </div>
                    <button
                      onClick={handleRemoveQr}
                      className="absolute top-2 right-2 p-1 bg-red-500 hover:bg-red-600 text-white rounded-full shadow-lg transition-colors z-10"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-1 text-center px-4">
                    <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-white/10 flex items-center justify-center text-slate-500 group-hover:bg-primary group-hover:text-white transition-colors mb-1">
                      <Upload className="w-5 h-5" />
                    </div>
                    <span className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                      Drag & drop or{" "}
                      <span className="text-primary underline">browse</span>
                    </span>
                    <span className="text-[10px] text-slate-400">
                      Support QRIS, Bank QR, or E-Wallet QR
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
          <p className="text-[10px] text-slate-500 italic">
            * You can provide bank details, a QR code, or both to make it easier
            for the agency to process payments.
          </p>
        </div>
      </div>
    </div>
  );
};
