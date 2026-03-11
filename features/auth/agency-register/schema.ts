import * as z from 'zod';

// Base object schema (tanpa refine) - digunakan untuk per-step validation
export const baseSchema = z.object({
  // Step 1: Account
  username: z.string().min(3, { message: 'Username minimal 3 karakter' }).regex(/^[a-zA-Z0-9_-]+$/, { message: 'Username hanya boleh huruf, angka, dash, dan underscore' }),
  email: z.string().email({ message: 'Email tidak valid' }),
  password: z.string()
    .min(8, { message: 'Password minimal 8 karakter' })
    .regex(/[A-Z]/, { message: 'Password harus mengandung huruf kapital' })
    .regex(/[0-9]/, { message: 'Password harus mengandung angka' })
    .regex(/[^A-Za-z0-9]/, { message: 'Password harus mengandung karakter spesial' }),
  confirmPassword: z.string().min(8, { message: 'Konfirmasi password minimal 8 karakter' }),
  
  // Step 2: Agency
  companyName: z.string().min(2, { message: 'Nama perusahaan minimal 2 karakter' }),
  brandName: z.string().optional(),
  instagramLink: z.string()
    .url({ message: 'Must be a valid URL (e.g., https://instagram.com/...)' }),
  address: z.string().min(5, { message: 'Alamat minimal 5 karakter' }),
  description: z.string().optional(),
  
  // Step 3: Contact
  picName: z.string().min(2, { message: 'Nama PIC minimal 2 karakter' }),
  phone: z.string()
    .min(10, { message: 'Nomor telepon minimal 10 digit' })
    .max(15, { message: 'Nomor telepon maksimal 15 digit' })
    .regex(/^[0-9]+$/, { message: 'Nomor telepon hanya boleh berisi angka' }),
  picRole: z.string().optional(),
  termsAccepted: z.boolean().refine((val) => val === true, {
    message: 'Anda harus menyetujui syarat & ketentuan untuk mendaftar',
  }),
});

// Per-step schemas for step navigation validation
export const step1Schema = baseSchema
  .pick({ username: true, email: true, password: true, confirmPassword: true })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Password tidak cocok",
    path: ["confirmPassword"],
  });

export const step2Schema = baseSchema
  .pick({ companyName: true, brandName: true, instagramLink: true, address: true, description: true });

export const step3Schema = baseSchema
  .pick({ picName: true, phone: true, picRole: true, termsAccepted: true });

// Full schema with refine - used by the form resolver
export const registerSchema = baseSchema.refine((data) => data.password === data.confirmPassword, {
  message: "Password tidak cocok",
  path: ["confirmPassword"],
});

export type RegisterFormValues = z.infer<typeof registerSchema>;
