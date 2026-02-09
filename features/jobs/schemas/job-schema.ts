import * as z from 'zod';

export const jobSchema = z.object({
    job_type: z.enum(['NON_VISIT', 'VISIT']),
    title: z.string().min(5, 'Judul minimal 5 karakter'),
    social_media: z.array(z.string()).min(1, 'Pilih minimal satu platform sosmed'),
    total_amount: z.number().min(10000, 'Budget minimal Rp 10.000'),

    // Registration
    registration_start_date: z.string().min(1, 'Wajib diisi'),
    registration_end_date: z.string().min(1, 'Wajib diisi'),

    // Campaign
    campaign_start_date: z.string().min(1, 'Wajib diisi'),
    campaign_end_date: z.string().min(1, 'Wajib diisi'),

    // Post
    post_start_date: z.string().min(1, 'Wajib diisi'),
    post_end_date: z.string().min(1, 'Wajib diisi'),

    // Criteria
    age_min: z.number().min(0).optional(),
    age_max: z.number().min(0).optional(),
    niche: z.string().min(1, 'Niche wajib diisi'),
    gender_target: z.enum(['MALE', 'FEMALE', 'ALL']),
    min_followers: z.number().min(0, 'Followers minimal 0'),

    // About
    campaign_about: z.string().min(20, 'Deskripsi kampanye minimal 20 karakter'),
    sow: z.string().min(10, 'Scope of Work (SOW) minimal 10 karakter'),
    related_links: z.array(z.object({ url: z.string().url('Format link tidak valid') })),
    caption_rules: z.string().min(1, 'Aturan caption wajib diisi'),

    // Visit specifics (only if visit)
    location: z.string().optional(),
    visit_time: z.string().optional(),
    talent_domicile: z.array(z.string()).optional(),
}).superRefine((data, ctx) => {
    if (data.job_type === 'VISIT') {
        if (!data.location) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "Lokasi visit wajib diisi",
                path: ["location"],
            });
        }
        if (!data.visit_time) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "Waktu visit wajib diisi",
                path: ["visit_time"],
            });
        }
        if (!data.talent_domicile || data.talent_domicile.length === 0) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "Pilih minimal satu domisili talent",
                path: ["talent_domicile"],
            });
        }
    }
});

export interface JobFormValues {
    job_type: 'NON_VISIT' | 'VISIT';
    title: string;
    social_media: string[];
    total_amount: number;
    registration_start_date: string;
    registration_end_date: string;
    campaign_start_date: string;
    campaign_end_date: string;
    post_start_date: string;
    post_end_date: string;
    age_min?: number;
    age_max?: number;
    niche: string;
    gender_target: 'MALE' | 'FEMALE' | 'ALL';
    min_followers: number;
    campaign_about: string;
    sow: string;
    related_links: { url: string }[];
    caption_rules: string;
    location?: string;
    visit_time?: string;
    talent_domicile?: string[];
}

