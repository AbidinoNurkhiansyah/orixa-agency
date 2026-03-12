"use client";

import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { 
  User, 
  Building2, 
  Instagram, 
  Phone, 
  MapPin, 
  Mail, 
  Zap, 
  FileText,
  Save,
  Loader2
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const profileSchema = z.object({
  username: z.string().min(3, "Username minimal 3 karakter"),
  email: z.string().email("Email tidak valid"),
  company_name: z.string().min(2, "Nama perusahaan minimal 2 karakter"),
  brand_name: z.string().optional(),
  instagram_link: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  phone: z.string().min(10, "Minimal 10 digit"),
  address: z.string().optional(),
  description: z.string().optional(),
  pic_name: z.string().min(2, "Nama PIC minimal 2 karakter"),
  pic_role: z.string().optional(),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export function ProfileForm() {
  const { data: session, update: updateSession } = useSession();
  const [isLoading, setIsLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      username: "",
      email: "",
      company_name: "",
      brand_name: "",
      instagram_link: "",
      phone: "",
      address: "",
      description: "",
      pic_name: "",
      pic_role: "",
    },
  });

  useEffect(() => {
    if (session?.user) {
      const user = session.user as any;
      const profile = user.client_profile || {};
      
      form.reset({
        username: user.name || "",
        email: user.email || "",
        company_name: profile.company_name || "",
        brand_name: profile.brand_name || "",
        instagram_link: profile.instagram_link || "",
        phone: profile.phone || "",
        address: profile.address || "",
        description: profile.description || "",
        pic_name: profile.pic_name || "",
        pic_role: profile.pic_role || "",
      });
    }
  }, [session, form]);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  async function onSubmit(data: ProfileFormValues) {
    setIsLoading(true);
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api'}/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
          "Authorization": `Bearer ${(session as any)?.accessToken}`,
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Gagal memperbarui profil");
      }

      const result = await response.json();
      
      // Update session with new data
      await updateSession({
        ...session,
        user: {
          ...session?.user,
          name: result.user.username,
          email: result.user.email,
          client_profile: result.user.client_profile,
        }
      });

      toast.success("Profil berhasil diperbarui!");
    } catch (error) {
      console.error(error);
      toast.error("Terjadi kesalahan saat memperbarui profil");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Account Info */}
          <div className="space-y-6">
            <Card className="rounded-2xl overflow-hidden border-none shadow-xl bg-white dark:bg-[#12121a]">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-bold flex items-center gap-2">
                  <User className="h-5 w-5 text-pink-500" />
                  Informasi PIC
                </CardTitle>
                <CardDescription className="text-xs">Orang yang bertanggung jawab</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="pic_name"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel className="text-[10px] font-black uppercase tracking-wider ml-1">Nama PIC</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Nama Lengkap" className="rounded-xl h-11 bg-slate-50 dark:bg-white/5 border-slate-100 dark:border-white/10" />
                      </FormControl>
                      <FormMessage className="text-[10px]" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="pic_role"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel className="text-[10px] font-black uppercase tracking-wider ml-1">Jabatan PIC</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Contoh: Marketing Manager" className="rounded-xl h-11 bg-slate-50 dark:bg-white/5 border-slate-100 dark:border-white/10" />
                      </FormControl>
                      <FormMessage className="text-[10px]" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel className="text-[10px] font-black uppercase tracking-wider ml-1">Nomor WhatsApp</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                          <Input {...field} placeholder="081234567..." className="pl-10 rounded-xl h-11 bg-slate-50 dark:bg-white/5 border-slate-100 dark:border-white/10" />
                        </div>
                      </FormControl>
                      <FormMessage className="text-[10px]" />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Business Info */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="rounded-2xl overflow-hidden border-none shadow-xl bg-white dark:bg-[#12121a]">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-bold flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-purple-600" />
                  Detail Bisnis & Brand
                </CardTitle>
                <CardDescription className="text-xs">Informasi yang akan tampil di platform</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="company_name"
                    render={({ field }) => (
                      <FormItem className="space-y-1">
                        <FormLabel className="text-[10px] font-black uppercase tracking-wider ml-1">Nama Perusahaan (Legal)</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="PT. Nama Perusahaan" className="rounded-xl h-11 bg-slate-50 dark:bg-white/5 border-slate-100 dark:border-white/10" />
                        </FormControl>
                        <FormMessage className="text-[10px]" />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="brand_name"
                    render={({ field }) => (
                      <FormItem className="space-y-1">
                        <FormLabel className="text-[10px] font-black uppercase tracking-wider ml-1 flex items-center gap-1">
                          Nama Brand
                          <Zap className="h-3 w-3 text-amber-500" />
                        </FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="Nama Brand Anda" className="rounded-xl h-11 bg-slate-50 dark:bg-white/5 border-slate-100 dark:border-white/10" />
                        </FormControl>
                        <FormMessage className="text-[10px]" />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="instagram_link"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel className="text-[10px] font-black uppercase tracking-wider ml-1">Link Instagram Brand</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Instagram className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-pink-500" />
                          <Input {...field} placeholder="https://instagram.com/brandname" className="pl-10 rounded-xl h-11 bg-slate-50 dark:bg-white/5 border-slate-100 dark:border-white/10" />
                        </div>
                      </FormControl>
                      <FormMessage className="text-[10px]" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel className="text-[10px] font-black uppercase tracking-wider ml-1">Alamat Bisnis</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <MapPin className="absolute left-3.5 top-3.5 h-4 w-4 text-purple-500" />
                          <Textarea {...field} placeholder="Jl. Contoh No. 123, Kota..." className="pl-10 min-h-[100px] rounded-xl bg-slate-50 dark:bg-white/5 border-slate-100 dark:border-white/10" />
                        </div>
                      </FormControl>
                      <FormMessage className="text-[10px]" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel className="text-[10px] font-black uppercase tracking-wider ml-1">Deskripsi & Niche Brand</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <FileText className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                          <Textarea {...field} placeholder="Ceritakan sedikit tentang brand Anda..." className="pl-10 min-h-[120px] rounded-xl bg-slate-50 dark:bg-white/5 border-slate-100 dark:border-white/10" />
                        </div>
                      </FormControl>
                      <FormMessage className="text-[10px]" />
                    </FormItem>
                  )}
                />

                <div className="flex justify-end pt-4">
                  <Button 
                    type="submit" 
                    disabled={isLoading}
                    className="rounded-2xl h-14 px-10 font-bold text-sm tracking-widest text-white from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-xl shadow-purple-500/20 transition-all active:scale-95"
                  >
                    {isLoading ? (
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    ) : (
                      <Save className="mr-2 h-5 w-5" />
                    )}
                    Simpan Perubahan
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </form>
      </Form>
  );
}
