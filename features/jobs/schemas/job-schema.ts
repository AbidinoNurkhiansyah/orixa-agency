import * as z from 'zod';

export const jobSchema = z.object({
    title: z.string().min(5, 'Judul minimal 5 karakter'),
    description: z.string().min(20, 'Deskripsi minimal 20 karakter agar jelas'),
    total_amount: z.number().min(10000, 'Budget minimal Rp 10.000'),
    start_date: z.string().min(1, 'Tanggal mulai wajib diisi'),
    end_date: z.string().min(1, 'Deadline wajib diisi'),
});

export interface JobFormValues {
    title: string;
    description: string;
    total_amount: number;
    start_date: string;
    end_date: string;
}

