"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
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
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Lock, Mail, ArrowRight, UserCircle2, Briefcase } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { toast } from "sonner";

const loginSchema = z.object({
  email: z.string().email({ message: "Email tidak valid" }),
  password: z.string().min(6, { message: "Password minimal 6 karakter" }),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function LoginForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: LoginFormValues, role: string) {
    setIsLoading(true);

    try {
      const result = await signIn("credentials", {
        email: values.email,
        password: values.password,
        redirect: false,
      });

      if (result?.error) {
        if (result.error.includes("ACCOUNT_NOT_FOUND")) {
          toast.error(
            "Akun belum terdaftar. Silakan registrasi terlebih dahulu.",
          );
        } else {
          toast.error("Login gagal! Periksa email dan password.");
        }
        setIsLoading(false);
      } else {
        toast.success(
          `Welcome back, ${role === "client" ? "Partner" : "Talent"}!`,
        );
        if (role === "client") router.replace("/client/dashboard");
        if (role === "talent") router.replace("/talent/dashboard");
      }
    } catch (error) {
      toast.error("Terjadi kesalahan sistem.");
      setIsLoading(false);
    }
  }

  return (
    <Card className="bg-background/40 border-primary/10 backdrop-blur-xl shadow-2xl border-2">
      <CardHeader>
        <CardTitle className="text-foreground text-2xl font-black text-center">
          Member Access
        </CardTitle>
        <CardDescription className="text-muted-foreground text-center">
          Pilih portal masuk sesuai peran Anda
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="client" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-muted/50 p-1 rounded-xl">
            <TabsTrigger
              value="client"
              className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white transition-all flex gap-2"
            >
              <Briefcase className="w-4 h-4" /> Client
            </TabsTrigger>
            <TabsTrigger
              value="talent"
              className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white transition-all flex gap-2"
            >
              <UserCircle2 className="w-4 h-4" /> Talent
            </TabsTrigger>
          </TabsList>

          {["client", "talent"].map((role) => (
            <TabsContent key={role} value={role} className="mt-6">
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit((v) => onSubmit(v, role))}
                  className="space-y-4"
                >
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-muted-foreground">
                          Email Address
                        </FormLabel>
                        <div className="relative">
                          <Mail className="absolute left-3 top-2.5 h-4 w-4 text-primary opacity-50" />
                          <FormControl>
                            <Input
                              placeholder="name@company.com"
                              {...field}
                              className="pl-10 h-12 bg-background/50 border-primary/5 focus:border-primary text-foreground placeholder:text-muted-foreground/50 transition-colors"
                            />
                          </FormControl>
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-muted-foreground">
                          Password
                        </FormLabel>
                        <div className="relative">
                          <Lock className="absolute left-3 top-2.5 h-4 w-4 text-primary opacity-50" />
                          <FormControl>
                            <Input
                              type="password"
                              placeholder="••••••••"
                              {...field}
                              className="pl-10 h-12 bg-background/50 border-primary/5 focus:border-primary text-foreground placeholder:text-muted-foreground/50 transition-colors"
                            />
                          </FormControl>
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl shadow-lg shadow-primary/20 transition-all"
                  >
                    {isLoading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <span className="flex items-center gap-2">
                        Masuk Dashboard <ArrowRight className="w-4 h-4" />
                      </span>
                    )}
                  </Button>
                </form>
              </Form>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
      <CardFooter className="flex flex-col space-y-4">
        <div className="text-sm text-center text-muted-foreground">
          Belum punya akun?{" "}
          <Link
            href="/register"
            className="text-primary font-bold hover:underline"
          >
            Daftar sekarang
          </Link>
        </div>
      </CardFooter>
    </Card>
  );
}
