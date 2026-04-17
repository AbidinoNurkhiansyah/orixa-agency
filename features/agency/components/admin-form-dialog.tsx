"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormDescription,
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
import { useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { User } from "@/types";

const adminSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .optional()
    .or(z.literal("")),
  status: z.enum(["ACTIVE", "SUSPENDED"]),
});

type AdminFormValues = z.infer<typeof adminSchema>;

interface AdminFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: User | null;
}

export const AdminFormDialog = ({
  isOpen,
  onClose,
  initialData,
}: AdminFormDialogProps) => {
  const isEdit = !!initialData;
  const queryClient = useQueryClient();
  const [loading, setLoading] = React.useState(false);

  const form = useForm<AdminFormValues>({
    resolver: zodResolver(adminSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
      status: "ACTIVE",
    },
  });

  React.useEffect(() => {
    if (initialData) {
      form.reset({
        username: initialData.username,
        email: initialData.email,
        password: "",
        status: initialData.status as any,
      });
    } else {
      form.reset({
        username: "",
        email: "",
        password: "",
        status: "ACTIVE",
      });
    }
  }, [initialData, form, isOpen]);

  const onSubmit = async (values: AdminFormValues) => {
    try {
      setLoading(true);
      if (isEdit && initialData) {
        const payload = { ...values };
        if (!payload.password) delete payload.password;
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
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[425px] rounded-3xl border-slate-100 dark:border-white/5 bg-white dark:bg-slate-900 shadow-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-black tracking-tight text-slate-900 dark:text-white">
            {isEdit ? "Edit Admin" : "Add New Admin"}
          </DialogTitle>
          <DialogDescription className="text-sm text-slate-500 dark:text-slate-400">
            {isEdit
              ? "Update the admin details below. Leave password empty to keep current."
              : "Register a new admin staff for your agency."}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-4 py-4"
          >
            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-bold uppercase tracking-widest text-slate-500">
                    Username
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="johndoe"
                      {...field}
                      className="rounded-xl border-slate-200 focus:ring-primary h-11"
                    />
                  </FormControl>
                  <FormMessage className="text-[10px]" />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-bold uppercase tracking-widest text-slate-500">
                    Email
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="john@example.com"
                      {...field}
                      className="rounded-xl border-slate-200 focus:ring-primary h-11"
                    />
                  </FormControl>
                  <FormMessage className="text-[10px]" />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-bold uppercase tracking-widest text-slate-500">
                    Password {isEdit && "(Optional)"}
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="password"
                      placeholder="********"
                      {...field}
                      className="rounded-xl border-slate-200 focus:ring-primary h-11"
                    />
                  </FormControl>
                  <FormMessage className="text-[10px]" />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="status"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-bold uppercase tracking-widest text-slate-500">
                    Status
                  </FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    value={field.value}
                  >
                    <FormControl>
                      <SelectTrigger className="rounded-xl border-slate-200 h-11">
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="rounded-xl border-slate-100 shadow-xl">
                      <SelectItem
                        value="ACTIVE"
                        className="text-sm font-medium"
                      >
                        Active
                      </SelectItem>
                      <SelectItem
                        value="SUSPENDED"
                        className="text-sm font-medium"
                      >
                        Inactive
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage className="text-[10px]" />
                </FormItem>
              )}
            />
            <DialogFooter className="pt-4 gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="h-11 rounded-xl px-6 font-bold text-xs uppercase tracking-widest border-slate-200 hover:bg-slate-50"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={loading}
                className="h-11 rounded-xl px-8 font-black text-xs uppercase tracking-widest bg-primary text-white shadow-lg shadow-primary/20 cursor-pointer"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : isEdit ? (
                  "Update Admin"
                ) : (
                  "Add Admin"
                )}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
