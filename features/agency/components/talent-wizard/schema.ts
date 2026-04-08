import * as z from "zod";

export const socialMediaSchema = z.object({
  platform: z.enum(["instagram", "tiktok", "youtube", "x", "facebook", "shopee"]),
  username: z.string().min(1, "Username is required"),
  followers_count: z.coerce.number().min(0),
  avg_likes: z.coerce.number().min(0),
  avg_comments: z.coerce.number().min(0),
  link: z.string().url("Invalid URL").optional().or(z.literal("")),
  avg_views: z.coerce.number().min(0),
  engagement_rate: z.coerce.number().min(0),
  performance_screenshot_path: z.string().optional(),
});

export const talentSchema = z
  .object({
    username: z.string().min(3, "Username must be at least 3 characters"),
    email: z.string().email("Invalid email"),
    password: z
      .string()
      .optional()
      .or(z.literal(""))
      .superRefine((val, ctx) => {
        if (!val || val.length === 0) return;
        if (val.length < 8) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Password minimal 8 karakter",
          });
        }
        if (!/[A-Z]/.test(val)) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Password harus mengandung huruf kapital",
          });
        }
        if (!/[0-9]/.test(val)) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Password harus mengandung angka",
          });
        }
        if (!/[^A-Za-z0-9]/.test(val)) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Password harus mengandung karakter spesial",
          });
        }
      }),
    confirmPassword: z.string().optional().or(z.literal("")),
    full_name: z.string().min(1, "Full Name is required"),
    niche: z.array(z.string()).min(1, "At least one niche is required"),
    domicile: z.string().min(1, "Domicile is required"),
    age: z.coerce.number().min(1, "Age is required"),
    job: z.string().min(1, "Job is required"),
    province: z.string().min(1, "Province is required"),
    regency: z.string().min(1, "Regency is required"),
    district: z.string().min(1, "District is required"),
    village: z.string().min(1, "Village is required"),
    marital_status: z.enum(["single", "married"]),
    gender: z.enum(["male", "female_non_hijab", "female_hijab"]),
    payout_bank: z.string().optional(),
    payout_account_number: z.string().optional(),
    payout_name: z.string().optional(),
    payout_qr_path: z.string().optional(),
    profile_photo_path: z.string().optional(),
    status: z.enum(["ACTIVE", "SUSPENDED"]).optional(),
    social_media: z
      .array(socialMediaSchema)
      .min(1, "At least one social media is required"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type TalentFormValues = z.infer<typeof talentSchema>;
